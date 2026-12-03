#include <ctype.h>
#include <errno.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <time.h>

#ifdef _WIN32
#define strcasecmp _stricmp
#else
#include <unistd.h>
#endif

#define MAX_LINE 1024
#define MAX_VOTERS 512
#define MAX_CANDIDATES 16
#define MAX_POST_BODY 16384

typedef enum {
    LANG_EN = 0,
    LANG_HI = 1,
    LANG_KN = 2
} LangCode;

typedef struct {
    char udid[32];
    char name[128];
    char categories[128];
    int eligible;
    int has_voted;
    char constituency[128];
} VoterRecord;

typedef struct {
    int id;
    char symbol_key[32];
    char photo[128];
    char name_en[128];
    char party_en[128];
    char name_hi[192];
    char party_hi[192];
    char name_kn[192];
    char party_kn[192];
} CandidateRecord;

static void trim_newline(char *s) {
    size_t len = strlen(s);
    while (len > 0 && (s[len - 1] == '\n' || s[len - 1] == '\r')) {
        s[len - 1] = '\0';
        len--;
    }
}

static void html_escape(const char *src, char *dst, size_t dst_size) {
    size_t j = 0;
    for (size_t i = 0; src[i] != '\0' && j + 7 < dst_size; i++) {
        unsigned char c = (unsigned char)src[i];
        if (c == '&') {
            memcpy(dst + j, "&amp;", 5);
            j += 5;
        } else if (c == '<') {
            memcpy(dst + j, "&lt;", 4);
            j += 4;
        } else if (c == '>') {
            memcpy(dst + j, "&gt;", 4);
            j += 4;
        } else if (c == '"') {
            memcpy(dst + j, "&quot;", 6);
            j += 6;
        } else if (c == '\'') {
            memcpy(dst + j, "&#39;", 5);
            j += 5;
        } else {
            dst[j++] = (char)c;
        }
    }
    dst[j] = '\0';
}

static void print_escaped(const char *src) {
    char buf[2048];
    html_escape(src ? src : "", buf, sizeof(buf));
    fputs(buf, stdout);
}

static int hex_val(char c) {
    if (c >= '0' && c <= '9') return c - '0';
    if (c >= 'a' && c <= 'f') return 10 + (c - 'a');
    if (c >= 'A' && c <= 'F') return 10 + (c - 'A');
    return -1;
}

static void url_decode(const char *src, char *dst, size_t dst_size) {
    size_t j = 0;
    for (size_t i = 0; src[i] != '\0' && j + 1 < dst_size; i++) {
        if (src[i] == '+') {
            dst[j++] = ' ';
        } else if (src[i] == '%' && src[i + 1] != '\0' && src[i + 2] != '\0') {
            int hi = hex_val(src[i + 1]);
            int lo = hex_val(src[i + 2]);
            if (hi >= 0 && lo >= 0) {
                dst[j++] = (char)((hi << 4) | lo);
                i += 2;
            } else {
                dst[j++] = src[i];
            }
        } else {
            dst[j++] = src[i];
        }
    }
    dst[j] = '\0';
}

static void get_param(const char *body, const char *key, char *out, size_t out_size) {
    out[0] = '\0';
    if (!body || !key) return;
    size_t key_len = strlen(key);
    const char *p = body;
    while (*p) {
        const char *amp = strchr(p, '&');
        size_t pair_len = amp ? (size_t)(amp - p) : strlen(p);
        const char *eq = memchr(p, '=', pair_len);
        if (eq) {
            size_t klen = (size_t)(eq - p);
            if (klen == key_len && strncmp(p, key, klen) == 0) {
                size_t vlen = pair_len - klen - 1;
                char raw[1024];
                if (vlen >= sizeof(raw)) vlen = sizeof(raw) - 1;
                memcpy(raw, eq + 1, vlen);
                raw[vlen] = '\0';
                url_decode(raw, out, out_size);
                return;
            }
        }
        if (!amp) break;
        p = amp + 1;
    }
}

static LangCode parse_lang(const char *lang_str) {
    if (strcmp(lang_str, "hi") == 0) return LANG_HI;
    if (strcmp(lang_str, "kn") == 0) return LANG_KN;
    return LANG_EN;
}

static const char *lang_code_str(LangCode lang) {
    if (lang == LANG_HI) return "hi";
    if (lang == LANG_KN) return "kn";
    return "en";
}

static const char *tr(LangCode lang, const char *en, const char *hi, const char *kn) {
    if (lang == LANG_HI) return hi;
    if (lang == LANG_KN) return kn;
    return en;
}

static void normalize_udid(const char *in, char *out, size_t out_size) {
    size_t j = 0;
    for (size_t i = 0; in[i] != '\0' && j + 1 < out_size; i++) {
        unsigned char c = (unsigned char)in[i];
        if (!isspace(c)) {
            out[j++] = (char)toupper(c);
        }
    }
    out[j] = '\0';
}

static int is_valid_udid_format(const char *udid) {
    if (strlen(udid) != 18) return 0;
    for (size_t i = 0; i < 18; i++) {
        unsigned char c = (unsigned char)udid[i];
        if (!isalnum(c)) return 0;
    }
    return 1;
}

static void resolve_data_path(const char *filename, char *out, size_t out_size) {
    const char *env_dir = getenv("VOTING_DATA_DIR");
    if (env_dir && env_dir[0] != '\0') {
        snprintf(out, out_size, "%s/%s", env_dir, filename);
        return;
    }
    char candidate1[512];
    snprintf(candidate1, sizeof(candidate1), "data/%s", filename);
    FILE *f = fopen(candidate1, "r");
    if (f) {
        fclose(f);
        snprintf(out, out_size, "%s", candidate1);
        return;
    }
    snprintf(out, out_size, "../data/%s", filename);
}

static int split_pipes(char *line, char *fields[], int max_fields) {
    int count = 0;
    char *p = line;
    fields[count++] = p;
    while (*p && count < max_fields) {
        if (*p == '|') {
            *p = '\0';
            fields[count++] = p + 1;
        }
        p++;
    }
    return count;
}

static int load_voters(VoterRecord *voters, int max_voters) {
    char path[512];
    resolve_data_path("udid_registry.txt", path, sizeof(path));
    FILE *fp = fopen(path, "r");
    if (!fp) return -1;

    char line[MAX_LINE];
    int count = 0;
    while (fgets(line, sizeof(line), fp) && count < max_voters) {
        trim_newline(line);
        if (line[0] == '\0' || line[0] == '#') continue;
        char *fields[8];
        int nf = split_pipes(line, fields, 8);
        if (nf < 5) continue;

        VoterRecord v;
        memset(&v, 0, sizeof(v));
        snprintf(v.udid, sizeof(v.udid), "%s", fields[0]);
        snprintf(v.name, sizeof(v.name), "%s", fields[1]);
        snprintf(v.categories, sizeof(v.categories), "%s", fields[2]);
        v.eligible = atoi(fields[3]);
        v.has_voted = atoi(fields[4]);
        if (nf >= 6) {
            snprintf(v.constituency, sizeof(v.constituency), "%s", fields[5]);
        } else {
            snprintf(v.constituency, sizeof(v.constituency), "General Constituency");
        }
        voters[count++] = v;
    }
    fclose(fp);
    return count;
}

static int save_voters(const VoterRecord *voters, int count) {
    char path[512];
    char tmp_path[540];
    resolve_data_path("udid_registry.txt", path, sizeof(path));
    snprintf(tmp_path, sizeof(tmp_path), "%s.tmp", path);

    FILE *fp = fopen(tmp_path, "w");
    if (!fp) return -1;

    for (int i = 0; i < count; i++) {
        fprintf(fp, "%s|%s|%s|%d|%d|%s\n",
                voters[i].udid,
                voters[i].name,
                voters[i].categories,
                voters[i].eligible,
                voters[i].has_voted,
                voters[i].constituency);
    }
    if (fclose(fp) != 0) {
        remove(tmp_path);
        return -1;
    }
    if (rename(tmp_path, path) != 0) {
        remove(tmp_path);
        return -1;
    }
    return 0;
}

static int load_candidates(CandidateRecord *cands, int max_cands) {
    char path[512];
    resolve_data_path("candidates.txt", path, sizeof(path));
    FILE *fp = fopen(path, "r");
    if (!fp) return -1;

    char line[MAX_LINE];
    int count = 0;
    while (fgets(line, sizeof(line), fp) && count < max_cands) {
        trim_newline(line);
        if (line[0] == '\0' || line[0] == '#') continue;
        char *fields[10];
        int nf = split_pipes(line, fields, 10);
        if (nf < 9) continue;

        CandidateRecord c;
        memset(&c, 0, sizeof(c));
        c.id = atoi(fields[0]);
        snprintf(c.symbol_key, sizeof(c.symbol_key), "%s", fields[1]);
        snprintf(c.photo, sizeof(c.photo), "%s", fields[2]);
        snprintf(c.name_en, sizeof(c.name_en), "%s", fields[3]);
        snprintf(c.party_en, sizeof(c.party_en), "%s", fields[4]);
        snprintf(c.name_hi, sizeof(c.name_hi), "%s", fields[5]);
        snprintf(c.party_hi, sizeof(c.party_hi), "%s", fields[6]);
        snprintf(c.name_kn, sizeof(c.name_kn), "%s", fields[7]);
        snprintf(c.party_kn, sizeof(c.party_kn), "%s", fields[8]);
        cands[count++] = c;
    }
    fclose(fp);
    return count;
}

static int record_anonymous_vote(int choice_id) {
    char path[512];
    resolve_data_path("votes.txt", path, sizeof(path));
    FILE *fp = fopen(path, "a");
    if (!fp) return -1;

    time_t now = time(NULL);
    struct tm *utc = gmtime(&now);
    char ts[32];
    if (utc) {
        strftime(ts, sizeof(ts), "%Y-%m-%dT%H:%M:%SZ", utc);
    } else {
        snprintf(ts, sizeof(ts), "0000-00-00T00:00:00Z");
    }

    fprintf(fp, "%d|%s\n", choice_id, ts);
    if (fclose(fp) != 0) return -1;
    return 0;
}

static void generate_receipt(char *out, size_t out_size) {
    unsigned int r1 = 0, r2 = 0;
    FILE *urand = fopen("/dev/urandom", "rb");
    if (urand) {
        if (fread(&r1, sizeof(r1), 1, urand) != 1) r1 = (unsigned int)time(NULL);
        if (fread(&r2, sizeof(r2), 1, urand) != 1) r2 = (unsigned int)clock();
        fclose(urand);
    } else {
        srand((unsigned int)(time(NULL) ^ clock()));
        r1 = (unsigned int)rand();
        r2 = (unsigned int)rand();
    }
    snprintf(out, out_size, "VH-%06u-%04u", (r1 % 900000U) + 100000U, (r2 % 9000U) + 1000U);
}

static void categories_to_tokens(const char *cats, char *out, size_t out_size) {
    size_t j = 0;
    for (size_t i = 0; cats[i] != '\0' && j + 1 < out_size; i++) {
        if (cats[i] == '+' || cats[i] == ',') {
            out[j++] = ' ';
        } else {
            out[j++] = cats[i];
        }
    }
    out[j] = '\0';
}

static int has_category(const char *cats, const char *token) {
    return strstr(cats, token) != NULL;
}

static void format_category_label(const char *cats, LangCode lang, char *out, size_t out_size) {
    out[0] = '\0';
    int first = 1;
    const char *tokens[] = {"VISUAL", "LOW_VISION", "LOCOMOTOR", "HEARING", "COGNITIVE", "SPEECH"};
    const char *en_labels[] = {
        "Visual Impairment / Blindness",
        "Low Vision",
        "Locomotor Disability",
        "Hearing Impairment / Deaf",
        "Cognitive / Intellectual Disability",
        "Speech Impairment"
    };
    const char *hi_labels[] = {
        "दृष्टि बाधिता / नेत्रहीनता",
        "कम दृष्टि",
        "चलन-अक्षमता (लोकोमोटर)",
        "श्रवण बाधिता",
        "संज्ञानात्मक / बौद्धिक दिव्यांगता",
        "वाक् बाधिता"
    };
    const char *kn_labels[] = {
        "ದೃಷ್ಟಿ ದೋಷ / ಅಂಧತ್ವ",
        "ಕಡಿಮೆ ದೃಷ್ಟಿ",
        "ಚಲನಶೀಲ ಅಂಗವೈಕಲ್ಯ",
        "ಶ್ರವಣ ದೋಷ",
        "ಬೌದ್ಧಿಕ / ಅರಿವಿನ ಅಂಗವೈಕಲ್ಯ",
        "ಮಾತು ದೋಷ"
    };

    for (int i = 0; i < 6; i++) {
        if (has_category(cats, tokens[i])) {
            if (!first) {
                strncat(out, " + ", out_size - strlen(out) - 1);
            }
            const char *lbl = tr(lang, en_labels[i], hi_labels[i], kn_labels[i]);
            strncat(out, lbl, out_size - strlen(out) - 1);
            first = 0;
        }
    }
    if (first) {
        snprintf(out, out_size, "%s", cats);
    }
}

static void print_symbol_svg(const char *key) {
    if (strcmp(key, "lotus") == 0) {
        fputs("<svg class=\"symbol-svg\" viewBox=\"0 0 64 64\" aria-hidden=\"true\" focusable=\"false\">"
              "<circle cx=\"32\" cy=\"32\" r=\"30\" fill=\"#FFF4E6\" stroke=\"#D96B08\" stroke-width=\"2\"/>"
              "<path d=\"M32 14 C37 23,39 32,32 42 C25 32,27 23,32 14 Z\" fill=\"#D96B08\"/>"
              "<path d=\"M20 22 C26 26,29 33,29 42 C21 39,17 31,20 22 Z\" fill=\"#F59E0B\"/>"
              "<path d=\"M44 22 C38 26,35 33,35 42 C43 39,47 31,44 22 Z\" fill=\"#F59E0B\"/>"
              "<path d=\"M16 44 Q32 49 48 44\" fill=\"none\" stroke=\"#0F294A\" stroke-width=\"3\" stroke-linecap=\"round\"/>"
              "</svg>", stdout);
    } else if (strcmp(key, "wheel") == 0) {
        fputs("<svg class=\"symbol-svg\" viewBox=\"0 0 64 64\" aria-hidden=\"true\" focusable=\"false\">"
              "<circle cx=\"32\" cy=\"32\" r=\"30\" fill=\"#EFF4FA\" stroke=\"#0B3B8C\" stroke-width=\"2\"/>"
              "<circle cx=\"32\" cy=\"32\" r=\"18\" fill=\"none\" stroke=\"#0B3B8C\" stroke-width=\"3.5\"/>"
              "<circle cx=\"32\" cy=\"32\" r=\"4\" fill=\"#0B3B8C\"/>"
              "<line x1=\"32\" y1=\"14\" x2=\"32\" y2=\"50\" stroke=\"#0B3B8C\" stroke-width=\"2.5\"/>"
              "<line x1=\"14\" y1=\"32\" x2=\"50\" y2=\"32\" stroke=\"#0B3B8C\" stroke-width=\"2.5\"/>"
              "<line x1=\"19\" y1=\"19\" x2=\"45\" y2=\"45\" stroke=\"#0B3B8C\" stroke-width=\"2.5\"/>"
              "<line x1=\"45\" y1=\"19\" x2=\"19\" y2=\"45\" stroke=\"#0B3B8C\" stroke-width=\"2.5\"/>"
              "</svg>", stdout);
    } else if (strcmp(key, "tree") == 0) {
        fputs("<svg class=\"symbol-svg\" viewBox=\"0 0 64 64\" aria-hidden=\"true\" focusable=\"false\">"
              "<circle cx=\"32\" cy=\"32\" r=\"30\" fill=\"#ECF7F0\" stroke=\"#116B2D\" stroke-width=\"2\"/>"
              "<rect x=\"29\" y=\"36\" width=\"6\" height=\"15\" rx=\"2\" fill=\"#7C4A21\"/>"
              "<circle cx=\"32\" cy=\"24\" r=\"11\" fill=\"#116B2D\"/>"
              "<circle cx=\"23\" cy=\"31\" r=\"8\" fill=\"#15803D\"/>"
              "<circle cx=\"41\" cy=\"31\" r=\"8\" fill=\"#15803D\"/>"
              "</svg>", stdout);
    } else if (strcmp(key, "star") == 0) {
        fputs("<svg class=\"symbol-svg\" viewBox=\"0 0 64 64\" aria-hidden=\"true\" focusable=\"false\">"
              "<circle cx=\"32\" cy=\"32\" r=\"30\" fill=\"#F5F3FF\" stroke=\"#3730A3\" stroke-width=\"2\"/>"
              "<polygon points=\"32,13 37,25 50,25 39.5,33 43.5,46 32,38.5 20.5,46 24.5,33 14,25 27,25\" fill=\"#3730A3\"/>"
              "</svg>", stdout);
    } else if (strcmp(key, "sun") == 0) {
        fputs("<svg class=\"symbol-svg\" viewBox=\"0 0 64 64\" aria-hidden=\"true\" focusable=\"false\">"
              "<circle cx=\"32\" cy=\"32\" r=\"30\" fill=\"#FEF9C3\" stroke=\"#B45309\" stroke-width=\"2\"/>"
              "<circle cx=\"32\" cy=\"32\" r=\"10\" fill=\"#D97706\"/>"
              "<g stroke=\"#D97706\" stroke-width=\"3\" stroke-linecap=\"round\">"
              "<line x1=\"32\" y1=\"12\" x2=\"32\" y2=\"18\"/><line x1=\"32\" y1=\"46\" x2=\"32\" y2=\"52\"/>"
              "<line x1=\"12\" y1=\"32\" x2=\"18\" y2=\"32\"/><line x1=\"46\" y1=\"32\" x2=\"52\" y2=\"32\"/>"
              "<line x1=\"18\" y1=\"18\" x2=\"22\" y2=\"22\"/><line x1=\"42\" y1=\"42\" x2=\"46\" y2=\"46\"/>"
              "<line x1=\"46\" y1=\"18\" x2=\"42\" y2=\"22\"/><line x1=\"22\" y1=\"42\" x2=\"18\" y2=\"46\"/>"
              "</g></svg>", stdout);
    } else {
        fputs("<svg class=\"symbol-svg\" viewBox=\"0 0 64 64\" aria-hidden=\"true\" focusable=\"false\">"
              "<circle cx=\"32\" cy=\"32\" r=\"30\" fill=\"#F1F5F9\" stroke=\"#475569\" stroke-width=\"2\"/>"
              "<circle cx=\"32\" cy=\"32\" r=\"15\" fill=\"none\" stroke=\"#334155\" stroke-width=\"3\"/>"
              "<line x1=\"21\" y1=\"21\" x2=\"43\" y2=\"43\" stroke=\"#334155\" stroke-width=\"3\"/>"
              "</svg>", stdout);
    }
}

static void print_header_and_nav(LangCode lang, const char *page_title, const char *page_id, const char *disability_tokens) {
    printf("Content-Type: text/html; charset=utf-8\r\n\r\n");
    printf("<!DOCTYPE html>\n<html lang=\"%s\">\n<head>\n", lang_code_str(lang));
    fputs("<meta charset=\"UTF-8\">\n"
          "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n", stdout);
    printf("<title>%s | Voting Helper</title>\n", page_title);
    fputs("<link rel=\"preconnect\" href=\"https://fonts.googleapis.com\">\n"
          "<link rel=\"preconnect\" href=\"https://fonts.gstatic.com\" crossorigin>\n"
          "<link href=\"https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;600;700&family=Noto+Sans+Kannada:wght@400;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Source+Serif+4:wght@600;700&display=swap\" rel=\"stylesheet\">\n"
          "<link rel=\"stylesheet\" href=\"/css/styles.css\">\n"
          "</head>\n", stdout);

    if (disability_tokens && disability_tokens[0] != '\0') {
        printf("<body data-page=\"%s\" data-disability=\"", page_id);
        print_escaped(disability_tokens);
        printf("\" data-lang=\"%s\">\n", lang_code_str(lang));
    } else {
        printf("<body data-page=\"%s\" data-lang=\"%s\">\n", page_id, lang_code_str(lang));
    }

    fputs("<a href=\"#main-content\" class=\"skip-link\" data-i18n=\"skip_to_content\">Skip to main content</a>\n", stdout);
    fputs("<div class=\"tricolour-bar\" aria-hidden=\"true\"></div>\n", stdout);
    fputs("<header class=\"site-header\">\n", stdout);
    fputs("  <div class=\"container top-strip\">\n", stdout);
    /* Left: Ashoka Emblem */
    fputs("    <div class=\"emblem-wrap\">\n"
          "      <img src=\"/assets/aistudio/image_b5590c39.png\" alt=\"State Emblem of India\" class=\"ashoka-emblem\" />\n"
          "    </div>\n", stdout);

    /* Center: Heading */
    fputs("    <div class=\"header-title-wrap\">\n", stdout);
    printf("      <h1 class=\"site-title\" data-i18n=\"site_header_title\">%s</h1>\n",
           tr(lang,
              "Voting Helper – Accessible Voting for Every Indian Citizen",
              "वोटिंग हेल्पर – प्रत्येक भारतीय नागरिक के लिए सुलभ मतदान",
              "ವೋಟಿಂಗ್ ಹೆಲ್ಪರ್ – ಪ್ರತಿಯೊಬ್ಬ ಭಾರತೀಯ ನಾಗರಿಕರಿಗೂ ಸುಲಭ ಮತದಾನ"));
    fputs("    </div>\n", stdout);

    /* Right: Tricolour Flag + Language Switcher */
    fputs("    <div class=\"header-right\">\n"
          "      <svg class=\"indian-flag\" viewBox=\"0 0 90 60\" role=\"img\" aria-label=\"National Flag of India\">\n"
          "        <rect width=\"90\" height=\"20\" y=\"0\" fill=\"#FF9933\"/>\n"
          "        <rect width=\"90\" height=\"20\" y=\"20\" fill=\"#FFFFFF\"/>\n"
          "        <rect width=\"90\" height=\"20\" y=\"40\" fill=\"#138808\"/>\n"
          "        <circle cx=\"45\" cy=\"30\" r=\"7.5\" fill=\"none\" stroke=\"#000080\" stroke-width=\"1.4\"/>\n"
          "        <circle cx=\"45\" cy=\"30\" r=\"1.5\" fill=\"#000080\"/>\n"
          "      </svg>\n"
          "      <div class=\"lang-switcher\" role=\"group\" aria-label=\"Language selector\">\n"
          "        <button type=\"button\" class=\"lang-btn\" data-set-lang=\"en\">English</button>\n"
          "        <span aria-hidden=\"true\">|</span>\n"
          "        <button type=\"button\" class=\"lang-btn\" data-set-lang=\"hi\">हिन्दी</button>\n"
          "        <span aria-hidden=\"true\">|</span>\n"
          "        <button type=\"button\" class=\"lang-btn\" data-set-lang=\"kn\">ಕನ್ನಡ</button>\n"
          "      </div>\n"
          "    </div>\n", stdout);
    fputs("  </div>\n", stdout);

    /* Navigation bar */
    fputs("  <nav class=\"main-nav\" aria-label=\"Main navigation\">\n"
          "    <div class=\"container nav-inner\">\n"
          "      <ul class=\"nav-list\">\n", stdout);
    printf("        <li><a href=\"/index.html\" data-i18n=\"nav_home\">%s</a></li>\n", tr(lang, "Home", "होम", "ಮುಖಪುಟ"));
    printf("        <li><a href=\"/how-it-works.html\" data-i18n=\"nav_how\">%s</a></li>\n", tr(lang, "How It Works", "यह कैसे काम करता है", "ಇದು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ"));
    printf("        <li><a href=\"/vote.html\" class=\"active\" aria-current=\"page\" data-i18n=\"nav_vote\">%s</a></li>\n", tr(lang, "Vote Now", "अभी मतदान करें", "ಈಗ ಮತ ಚಲಾಯಿಸಿ"));
    printf("        <li><a href=\"/accessibility.html\" data-i18n=\"nav_access\">%s</a></li>\n", tr(lang, "Accessibility Features", "सुलभता सुविधाएँ", "ಸೌಲಭ್ಯ ವೈಶಿಷ್ಟ್ಯಗಳು"));
    printf("        <li><a href=\"/faqs.html\" data-i18n=\"nav_faqs\">%s</a></li>\n", tr(lang, "FAQs", "सामान्य प्रश्न", "ಪ್ರಶ್ನೋತ್ತರಗಳು"));
    printf("        <li><a href=\"/contact.html\" data-i18n=\"nav_contact\">%s</a></li>\n", tr(lang, "Help & Contact", "सहायता एवं संपर्क", "ಸಹಾಯ ಮತ್ತು ಸಂಪರ್ಕ"));
    fputs("      </ul>\n    </div>\n  </nav>\n", stdout);

    /* Accessibility toolbar */
    fputs("  <div class=\"a11y-toolbar\" role=\"region\" aria-label=\"Accessibility tools\">\n"
          "    <div class=\"container a11y-inner\">\n", stdout);
    printf("      <span class=\"a11y-label\" data-i18n=\"a11y_tools\">%s</span>\n", tr(lang, "Accessibility Tools:", "सुलभता उपकरण:", "ಸೌಲಭ್ಯ ಸಾಧನಗಳು:"));
    fputs("      <div class=\"a11y-controls\">\n", stdout);
    printf("        <button type=\"button\" id=\"btn-font-dec\" class=\"tool-btn\" aria-label=\"Decrease text size\">A-</button>\n");
    printf("        <button type=\"button\" id=\"btn-font-reset\" class=\"tool-btn\" aria-label=\"Reset text size\">A</button>\n");
    printf("        <button type=\"button\" id=\"btn-font-inc\" class=\"tool-btn\" aria-label=\"Increase text size\">A+</button>\n");
    printf("        <button type=\"button\" id=\"btn-contrast\" class=\"tool-btn\" aria-pressed=\"false\" data-i18n=\"btn_contrast\">%s</button>\n",
           tr(lang, "High Contrast", "उच्च कंट्रास्ट", "ಹೆಚ್ಚಿನ ಕಾಂಟ್ರಾಸ್ಟ್"));
    printf("        <button type=\"button\" id=\"btn-read-aloud\" class=\"tool-btn tool-btn-primary\" aria-pressed=\"false\" data-i18n=\"btn_read_aloud\">%s</button>\n",
           tr(lang, "Read Aloud", "जोर से पढ़ें", "ಗಟ್ಟಿಯಾಗಿ ಓದಿ"));
    fputs("      </div>\n    </div>\n  </div>\n</header>\n", stdout);
    fputs("<main id=\"main-content\" class=\"container page-main\">\n", stdout);
}

static void print_footer(LangCode lang) {
    fputs("</main>\n<footer class=\"site-footer\">\n  <div class=\"container footer-inner\">\n", stdout);
    printf("    <p class=\"footer-motto\" data-i18n=\"footer_motto\">%s</p>\n",
           tr(lang, "Every citizen. Every vote. Every time.", "हर नागरिक। हर वोट। हर बार।", "ಪ್ರತಿಯೊಬ್ಬ ನಾಗರಿಕ. ಪ್ರತಿ ಮತ. ಪ್ರತಿ ಬಾರಿ."));
    fputs("    <div class=\"footer-links\">\n", stdout);
    printf("      <a href=\"/index.html\" data-i18n=\"nav_home\">%s</a>\n", tr(lang, "Home", "होम", "ಮುಖಪುಟ"));
    printf("      <a href=\"/how-it-works.html\" data-i18n=\"nav_how\">%s</a>\n", tr(lang, "How It Works", "यह कैसे काम करता है", "ಇದು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ"));
    printf("      <a href=\"/accessibility.html\" data-i18n=\"nav_access\">%s</a>\n", tr(lang, "Accessibility Features", "सुलभता सुविधाएँ", "ಸೌಲಭ್ಯ ವೈಶಿಷ್ಟ್ಯಗಳು"));
    printf("      <a href=\"/faqs.html\" data-i18n=\"nav_faqs\">%s</a>\n", tr(lang, "FAQs", "सामान्य प्रश्न", "ಪ್ರಶ್ನೋತ್ತರಗಳು"));
    printf("      <a href=\"/contact.html\" data-i18n=\"nav_contact\">%s</a>\n", tr(lang, "Help & Contact", "सहायता एवं संपर्क", "ಸಹಾಯ ಮತ್ತು ಸಂಪರ್ಕ"));
    fputs("    </div>\n", stdout);
    printf("    <p class=\"footer-helpline\" data-i18n=\"footer_helpline\">%s</p>\n",
           tr(lang,
              "National Voter Helpline: 1950 (Toll-Free)",
              "राष्ट्रीय मतदाता हेल्पलाइन: 1950 (टोल-फ्री)",
              "ರಾಷ್ಟ್ರೀಯ ಮತದಾರರ ಸಹಾಯವಾಣಿ: 1950 (ಟೋಲ್-ಫ್ರೀ)"));
    printf("    <p class=\"footer-note\" data-i18n=\"footer_fictional\">%s</p>\n",
           tr(lang,
              "All candidates and parties shown are fictional.",
              "दिखाए गए सभी उम्मीदवार और राजनीतिक दल काल्पनिक हैं।",
              "ತೋರಿಸಲಾದ ಎಲ್ಲಾ ಅಭ್ಯರ್ಥಿಗಳು ಮತ್ತು ಪಕ್ಷಗಳು ಕಾಲ್ಪನಿಕವಾಗಿವೆ."));
    fputs("  </div>\n</footer>\n<script src=\"/js/app.js\"></script>\n</body>\n</html>\n", stdout);
}

static void print_hearing_stepper(LangCode lang, int current_step) {
    const char *step_titles_en[] = {"1. Verify ID", "2. Ballot Setup", "3. Choose Candidate", "4. Confirm & Receipt"};
    const char *step_titles_hi[] = {"1. आईडी सत्यापित करें", "2. मतपत्र तैयार", "3. उम्मीदवार चुनें", "4. पुष्टि व रसीद"};
    const char *step_titles_kn[] = {"1. ಐಡಿ ಪರಿಶೀಲನೆ", "2. ಮತಪತ್ರ ಸಿದ್ಧ", "3. ಅಭ್ಯರ್ಥಿ ಆಯ್ಕೆ", "4. ದೃಢೀಕರಣ"};

    fputs("<section class=\"hearing-guide\" aria-label=\"Visual step progress\">\n", stdout);
    printf("  <div class=\"hearing-step-header\"><span class=\"sign-badge\" aria-hidden=\"true\">"
           "<svg viewBox=\"0 0 36 36\" width=\"28\" height=\"28\"><circle cx=\"18\" cy=\"18\" r=\"16\" fill=\"#0B3B8C\"/>"
           "<path d=\"M12 19 L12 12 M16 18 L16 10 M20 18 L20 11 M24 20 L24 14 M11 19 C11 25,24 26,24 20\" stroke=\"#FFF\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></svg>"
           "</span><strong data-i18n=\"hearing_step_banner\">%s %d / 4</strong></div>\n",
           tr(lang, "Visual Step Guide — Step", "दृश्य चरण मार्गदर्शिका — चरण", "ದೃಶ್ಯ ಹಂತದ ಮಾರ್ಗದರ್ಶಿ — ಹಂತ"),
           current_step);
    fputs("  <ol class=\"visual-stepper\">\n", stdout);
    for (int i = 1; i <= 4; i++) {
        const char *cls = (i < current_step) ? "step-done" : (i == current_step ? "step-active" : "step-pending");
        printf("    <li class=\"stepper-item %s\" data-i18n=\"stepper_%d\">%s</li>\n",
               cls, i, tr(lang, step_titles_en[i - 1], step_titles_hi[i - 1], step_titles_kn[i - 1]));
    }
    fputs("  </ol>\n</section>\n", stdout);
}

static void render_error_page(LangCode lang, const char *err_key, const char *err_en, const char *err_hi, const char *err_kn, const char *submitted_udid) {
    print_header_and_nav(lang, tr(lang, "Voter Verification", "मतदाता सत्यापन", "ಮತದಾರರ ಪರಿಶೀಲನೆ"), "verify-error", "");
    fputs("<section class=\"card-panel error-panel\" role=\"alert\" aria-live=\"assertive\">\n", stdout);
    printf("  <h2 data-i18n=\"verify_error_heading\">%s</h2>\n",
           tr(lang, "Unable to Verify UDID", "यूडीआईडी सत्यापित करने में असमर्थ", "UDID ಪರಿಶೀಲಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ"));
    printf("  <p class=\"error-message\" data-i18n=\"%s\">%s</p>\n", err_key, tr(lang, err_en, err_hi, err_kn));
    fputs("  <form method=\"POST\" action=\"/cgi-bin/voting.cgi\" class=\"verify-form\">\n"
          "    <input type=\"hidden\" name=\"action\" value=\"verify\">\n", stdout);
    printf("    <input type=\"hidden\" name=\"lang\" value=\"%s\" class=\"lang-hidden-input\">\n", lang_code_str(lang));
    printf("    <label for=\"udid-retry\" class=\"form-label\" data-i18n=\"udid_input_label\">%s</label>\n",
           tr(lang, "Enter 18-character Unique Disability ID (UDID)", "18-अक्षरों का विशिष्ट दिव्यांगता पहचान पत्र (UDID) दर्ज करें", "18-ಅಕ್ಷರಗಳ ವಿಶಿಷ್ಟ ಅಂಗವೈಕಲ್ಯ ಗುರುತಿನ ಚೀಟಿ (UDID) ನಮೂದಿಸಿ"));
    fputs("    <input id=\"udid-retry\" name=\"udid\" type=\"text\" maxlength=\"18\" minlength=\"18\" required autocomplete=\"off\" class=\"udid-input\" value=\"", stdout);
    print_escaped(submitted_udid);
    fputs("\" placeholder=\"KA2919880045123401\">\n", stdout);
    fputs("    <div class=\"form-actions\">\n", stdout);
    printf("      <button type=\"submit\" class=\"btn btn-primary btn-large\" data-i18n=\"btn_verify_udid\">%s</button>\n",
           tr(lang, "Verify UDID & Continue", "UDID सत्यापित करें और आगे बढ़ें", "UDID ಪರಿಶೀಲಿಸಿ ಮುಂದುವರಿಸಿ"));
    printf("      <a href=\"/vote.html\" class=\"btn btn-secondary\" data-i18n=\"btn_back_verify\">%s</a>\n",
           tr(lang, "View Sample IDs", "नमूना आईडी देखें", "ಮಾದರಿ ಐಡಿಗಳನ್ನು ನೋಡಿ"));
    fputs("    </div>\n  </form>\n</section>\n", stdout);
    print_footer(lang);
}

static void render_verified_page(LangCode lang, const VoterRecord *voter) {
    char tokens[128];
    char cat_label[256];
    categories_to_tokens(voter->categories, tokens, sizeof(tokens));
    format_category_label(voter->categories, lang, cat_label, sizeof(cat_label));

    print_header_and_nav(lang, tr(lang, "Verification Successful", "सत्यापन सफल", "ಪರಿಶೀಲನೆ ಯಶಸ್ವಿ"), "verified", tokens);

    if (has_category(voter->categories, "HEARING")) {
        print_hearing_stepper(lang, 2);
    }

    fputs("<section class=\"card-panel verified-panel\" aria-live=\"polite\">\n", stdout);
    printf("  <p class=\"status-kicker\" data-i18n=\"verified_kicker\">%s</p>\n",
           tr(lang, "UDID Verified Successfully", "UDID सफलतापूर्वक सत्यापित", "UDID ಯಶಸ್ವಿಯಾಗಿ ಪರಿಶೀಲಿಸಲಾಗಿದೆ"));
    printf("  <h2 class=\"verified-headline\" data-i18n=\"ballot_ready_msg\">%s</h2>\n",
           tr(lang, "Your ballot has been set up for you.", "आपका मतपत्र आपके लिए तैयार कर दिया गया है।", "ನಿಮ್ಮ ಮತಪತ್ರವನ್ನು ನಿಮಗಾಗಿ ಸಿದ್ಧಪಡಿಸಲಾಗಿದೆ."));

    fputs("  <dl class=\"voter-summary-grid\">\n", stdout);
    printf("    <div><dt data-i18n=\"label_voter_name\">%s</dt><dd>", tr(lang, "Voter Name", "मतदाता का नाम", "ಮತದಾರರ ಹೆಸರು"));
    print_escaped(voter->name);
    fputs("</dd></div>\n", stdout);

    printf("    <div><dt data-i18n=\"label_constituency\">%s</dt><dd>", tr(lang, "Constituency", "निर्वाचन क्षेत्र", "ಮತಕ್ಷೇತ್ರ"));
    print_escaped(voter->constituency);
    fputs("</dd></div>\n", stdout);

    printf("    <div><dt data-i18n=\"label_disability_cat\">%s</dt><dd id=\"detected-category-text\" data-category-codes=\"",
           tr(lang, "Detected Assistance Profile", "पहचानी गई सहायता श्रेणी", "ಗುರುತಿಸಲಾದ ಸಹಾಯ ವರ್ಗ"));
    print_escaped(voter->categories);
    fputs("\">", stdout);
    print_escaped(cat_label);
    fputs("</dd></div>\n", stdout);
    fputs("  </dl>\n", stdout);

    if (has_category(voter->categories, "VISUAL") || has_category(voter->categories, "LOW_VISION")) {
        printf("  <div class=\"assist-notice\" role=\"status\" data-i18n=\"assist_notice_visual\">%s</div>\n",
               tr(lang,
                  "High-contrast display and automatic voice guidance are now active. Press Enter or select Proceed to Ballot.",
                  "उच्च-कंट्रास्ट स्क्रीन और स्वचालित ध्वनि मार्गदर्शन अब सक्रिय हैं। आगे बढ़ने के लिए Enter दबाएँ या मतपत्र बटन चुनें।",
                  "ಹೆಚ್ಚಿನ ಕಾಂಟ್ರಾಸ್ಟ್ ಪರದೆ ಮತ್ತು ಸ್ವಯಂಚಾಲಿತ ಧ್ವನಿ ಮಾರ್ಗದರ್ಶನ ಸಕ್ರಿಯವಾಗಿದೆ. ಮುಂದುವರಿಸಲು Enter ಒತ್ತಿರಿ."));
    } else if (has_category(voter->categories, "COGNITIVE")) {
        printf("  <div class=\"assist-notice\" role=\"status\" data-i18n=\"assist_notice_cognitive\">%s</div>\n",
               tr(lang,
                  "We have prepared a calm, easy-to-read ballot. You will see one candidate at a time.",
                  "हमने आपके लिए एक शांत और पढ़ने में आसान मतपत्र तैयार किया है। आपको एक समय में एक उम्मीदवार दिखेगा।",
                  "ನಿಮಗಾಗಿ ಶಾಂತ ಮತ್ತು ಓದಲು ಸುಲಭವಾದ ಮತಪತ್ರವನ್ನು ಸಿದ್ಧಪಡಿಸಲಾಗಿದೆ. ಒಂದು ಸಮಯದಲ್ಲಿ ಒಬ್ಬ ಅಭ್ಯರ್ಥಿ ಕಾಣಿಸುತ್ತಾರೆ."));
    }

    fputs("  <form method=\"POST\" action=\"/cgi-bin/voting.cgi\" id=\"proceedBallotForm\" class=\"form-actions\">\n"
          "    <input type=\"hidden\" name=\"action\" value=\"ballot\">\n", stdout);
    fputs("    <input type=\"hidden\" name=\"udid\" value=\"", stdout);
    print_escaped(voter->udid);
    fputs("\">\n", stdout);
    printf("    <input type=\"hidden\" name=\"lang\" value=\"%s\" class=\"lang-hidden-input\">\n", lang_code_str(lang));
    printf("    <button type=\"submit\" id=\"proceed-ballot-btn\" class=\"btn btn-primary btn-xl\" data-i18n=\"btn_proceed_ballot\">%s</button>\n",
           tr(lang, "Proceed to Ballot", "मतपत्र पर जाएँ", "ಮತಪತ್ರಕ್ಕೆ ಮುಂದುವರಿಸಿ"));
    fputs("  </form>\n", stdout);
    fputs("</section>\n", stdout);
    print_footer(lang);
}

static void render_ballot_page(LangCode lang, const VoterRecord *voter, const CandidateRecord *cands, int cand_count) {
    char tokens[128];
    categories_to_tokens(voter->categories, tokens, sizeof(tokens));

    print_header_and_nav(lang, tr(lang, "Official Accessible Ballot", "आधिकारिक सुलभ मतपत्र", "ಅಧಿಕೃತ ಸುಲಭ ಮತಪತ್ರ"), "ballot", tokens);

    if (has_category(voter->categories, "HEARING")) {
        print_hearing_stepper(lang, 3);
    }

    int is_visual = has_category(voter->categories, "VISUAL");
    int is_low_vision = has_category(voter->categories, "LOW_VISION");
    int is_cognitive = has_category(voter->categories, "COGNITIVE");
    int is_locomotor = has_category(voter->categories, "LOCOMOTOR");
    int is_hearing = has_category(voter->categories, "HEARING");

    fputs("<section class=\"ballot-header card-panel\">\n", stdout);
    printf("  <h2 data-i18n=\"ballot_title\">%s</h2>\n",
           tr(lang, "Official General Election Ballot", "आधिकारिक आम चुनाव मतपत्र", "ಅಧಿಕೃತ ಸಾರ್ವತ್ರಿಕ ಚುನಾವಣಾ ಮತಪತ್ರ"));
    printf("  <p class=\"ballot-subtitle\" data-i18n=\"ballot_subtitle\">%s</p>\n",
           tr(lang,
              "Select one option below. Your selection stays completely private.",
              "नीचे से एक विकल्प चुनें। आपका चयन पूरी तरह गोपनीय रहता है।",
              "ಕೆಳಗಿನಿಂದ ಒಂದು ಆಯ್ಕೆಯನ್ನು ಆರಿಸಿ. ನಿಮ್ಮ ಆಯ್ಕೆ ಸಂಪೂರ್ಣವಾಗಿ ಗೌಪ್ಯವಾಗಿರುತ್ತದೆ."));

    if (is_visual || is_low_vision) {
        printf("  <div class=\"keyboard-guide\" role=\"note\" data-i18n=\"keyboard_guide_visual\">%s</div>\n",
               tr(lang,
                  "Keyboard Controls: Press 1 to 6 to select a candidate, Enter to review, R to repeat list, Space to pause/resume voice, B to go back.",
                  "कीबोर्ड नियंत्रण: चुनने के लिए 1 से 6 दबाएँ, समीक्षा के लिए Enter, सूची दोहराने के लिए R, आवाज रोकने/चलाने के लिए Space, वापस जाने के लिए B दबाएँ।",
                  "ಕೀಬೋರ್ಡ್ ನಿಯಂತ್ರಣಗಳು: ಆಯ್ಕೆ ಮಾಡಲು 1 ರಿಂದ 6 ಒತ್ತಿರಿ, ಪರಿಶೀಲಿಸಲು Enter, ಪಟ್ಟಿಯನ್ನು ಮತ್ತೆ ಕೇಳಲು R, ಧ್ವನಿ ನಿಲ್ಲಿಸಲು Space, ಹಿಂದಕ್ಕೆ ಹೋಗಲು B ಒತ್ತಿರಿ."));
        printf("  <button type=\"button\" id=\"btn-repeat-ballot\" class=\"btn btn-secondary\" data-i18n=\"btn_repeat_audio\">%s</button>\n",
               tr(lang, "Repeat Ballot Audio (R)", "मतपत्र ऑडियो दोहराएँ (R)", "ಮತಪತ್ರ ಧ್ವನಿ ಮತ್ತೆ ಕೇಳಿ (R)"));
    }

    if (is_hearing) {
        printf("  <div id=\"hearing-visual-alert\" class=\"visual-alert-box\" role=\"status\" aria-live=\"polite\" data-i18n=\"hearing_ballot_hint\">%s</div>\n",
               tr(lang,
                  "Visual Notice: Tap a candidate card below, then select Review Selected Choice at the bottom.",
                  "दृश्य सूचना: नीचे किसी उम्मीदवार कार्ड को चुनें, फिर नीचे चयन की समीक्षा करें बटन दबाएँ।",
                  "ದೃಶ್ಯ ಸೂಚನೆ: ಕೆಳಗಿನ ಅಭ್ಯರ್ಥಿ ಕಾರ್ಡ್ ಆಯ್ಕೆ ಮಾಡಿ, ನಂತರ ಕೆಳಗಿನ ಆಯ್ಕೆಯನ್ನು ಪರಿಶೀಲಿಸಿ ಬಟನ್ ಒತ್ತಿರಿ."));
    }

    if (is_cognitive) {
        printf("  <div class=\"cognitive-top-bar\">\n"
               "    <p id=\"cognitive-progress\" class=\"cognitive-step-count\">1 / %d</p>\n"
               "    <button type=\"button\" id=\"btn-official-help\" class=\"btn btn-help-official\" data-i18n=\"btn_need_help_official\">%s</button>\n"
               "  </div>\n",
               cand_count + 1,
               tr(lang, "Need help? Call an official", "मदद चाहिए? अधिकारी को बुलाएँ", "ಸಹಾಯ ಬೇಕೇ? ಅಧಿಕಾರಿಯನ್ನು ಕರೆಯಿರಿ"));
        fputs("  <div id=\"official-help-panel\" class=\"official-help-panel\" hidden>\n", stdout);
        printf("    <p data-i18n=\"official_help_text\">%s</p>\n",
               tr(lang,
                  "A polling official can assist you privately, or call Toll-Free Voter Helpline 1950.",
                  "मतदान अधिकारी आपकी गोपनीय रूप से सहायता कर सकते हैं, या टोल-फ्री हेल्पलाइन 1950 पर कॉल करें।",
                  "ಮತಗಟ್ಟೆ ಅಧಿಕಾರಿ ನಿಮಗೆ ಗೌಪ್ಯವಾಗಿ ಸಹಾಯ ಮಾಡಬಹುದು, ಅಥವಾ ಟೋಲ್-ಫ್ರೀ ಸಹಾಯವಾಣಿ 1950 ಗೆ ಕರೆ ಮಾಡಿ."));
        fputs("  </div>\n", stdout);
    }

    fputs("</section>\n", stdout);

    fputs("<form method=\"POST\" action=\"/cgi-bin/voting.cgi\" id=\"ballotForm\" class=\"ballot-form\">\n"
          "  <input type=\"hidden\" name=\"action\" value=\"review\">\n", stdout);
    fputs("  <input type=\"hidden\" name=\"udid\" value=\"", stdout);
    print_escaped(voter->udid);
    fputs("\">\n", stdout);
    printf("  <input type=\"hidden\" name=\"lang\" value=\"%s\" class=\"lang-hidden-input\">\n", lang_code_str(lang));

    fputs("  <div class=\"candidate-list\" role=\"radiogroup\" aria-label=\"Candidates and NOTA\">\n", stdout);
    for (int i = 0; i < cand_count; i++) {
        const CandidateRecord *c = &cands[i];
        const char *cname = tr(lang, c->name_en, c->name_hi, c->name_kn);
        const char *cparty = tr(lang, c->party_en, c->party_hi, c->party_kn);

        printf("    <label class=\"candidate-card%s\" data-option-num=\"%d\" data-name-en=\"",
               (i == 0 && is_cognitive) ? " is-active-card" : "", c->id);
        print_escaped(c->name_en);
        fputs("\" data-party-en=\"", stdout);
        print_escaped(c->party_en);
        fputs("\" data-name-hi=\"", stdout);
        print_escaped(c->name_hi);
        fputs("\" data-party-hi=\"", stdout);
        print_escaped(c->party_hi);
        fputs("\" data-name-kn=\"", stdout);
        print_escaped(c->name_kn);
        fputs("\" data-party-kn=\"", stdout);
        print_escaped(c->party_kn);
        fputs("\">\n", stdout);

        printf("      <input type=\"radio\" name=\"choice\" value=\"%d\" class=\"candidate-radio\" aria-label=\"Option %d: ",
               c->id, c->id);
        print_escaped(cname);
        fputs(", ", stdout);
        print_escaped(cparty);
        fputs("\">\n", stdout);

        printf("      <span class=\"option-number\">%d</span>\n", c->id);
        fputs("      <div class=\"candidate-photo-wrap\">\n", stdout);
        fputs("        <img src=\"", stdout);
        print_escaped(c->photo);
        fputs("\" alt=\"Portrait of ", stdout);
        print_escaped(c->name_en);
        fputs("\" class=\"candidate-photo\" onerror=\"this.style.display='none'\">\n", stdout);
        fputs("      </div>\n", stdout);

        fputs("      <div class=\"candidate-info\">\n", stdout);
        fputs("        <span class=\"candidate-name\">", stdout);
        print_escaped(cname);
        fputs("</span>\n", stdout);
        fputs("        <span class=\"candidate-party\">", stdout);
        print_escaped(cparty);
        fputs("</span>\n", stdout);
        fputs("      </div>\n", stdout);

        fputs("      <div class=\"candidate-symbol\">\n", stdout);
        print_symbol_svg(c->symbol_key);
        fputs("      </div>\n", stdout);

        if (is_locomotor || is_cognitive || is_visual || is_low_vision) {
            printf("      <button type=\"button\" class=\"btn-listen-card\" data-listen-option=\"%d\" aria-label=\"Listen option %d\" data-i18n=\"btn_listen\">%s</button>\n",
                   c->id, c->id, tr(lang, "Listen", "सुनें", "ಕೇಳಿ"));
        }
        if (is_cognitive) {
            printf("      <button type=\"button\" class=\"btn btn-primary btn-choose-one\" data-choose-one=\"%d\" data-i18n=\"btn_choose_this\">%s</button>\n",
                   c->id, tr(lang, "Choose this candidate", "इस उम्मीदवार को चुनें", "ಈ ಅಭ್ಯರ್ಥಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ"));
        }

        fputs("    </label>\n", stdout);
    }

    /* Option 6: NOTA */
    int nota_num = cand_count + 1;
    const char *nota_name = tr(lang, "NOTA – None of the Above", "नोटा (NOTA) – इनमें से कोई नहीं", "ನೋಟಾ (NOTA) – ಮೇಲಿನ ಯಾರೂ ಅಲ್ಲ");
    const char *nota_party = tr(lang, "Official Ballot Option", "आधिकारिक मतपत्र विकल्प", "ಅಧಿಕೃತ ಮತಪತ್ರ ಆಯ್ಕೆ");

    printf("    <label class=\"candidate-card candidate-nota\" data-option-num=\"%d\" "
           "data-name-en=\"NOTA – None of the Above\" data-party-en=\"Official Ballot Option\" "
           "data-name-hi=\"नोटा (NOTA) – इनमें से कोई नहीं\" data-party-hi=\"आधिकारिक मतपत्र विकल्प\" "
           "data-name-kn=\"ನೋಟಾ (NOTA) – ಮೇಲಿನ ಯಾರೂ ಅಲ್ಲ\" data-party-kn=\"ಅಧಿಕೃತ ಮತಪತ್ರ ಆಯ್ಕೆ\">\n",
           nota_num);
    printf("      <input type=\"radio\" name=\"choice\" value=\"%d\" class=\"candidate-radio\" aria-label=\"Option %d: ",
           nota_num, nota_num);
    print_escaped(nota_name);
    fputs("\">\n", stdout);
    printf("      <span class=\"option-number\">%d</span>\n", nota_num);
    fputs("      <div class=\"candidate-photo-wrap nota-box\" aria-hidden=\"true\">NOTA</div>\n", stdout);
    fputs("      <div class=\"candidate-info\">\n", stdout);
    fputs("        <span class=\"candidate-name\">", stdout);
    print_escaped(nota_name);
    fputs("</span>\n", stdout);
    fputs("        <span class=\"candidate-party\">", stdout);
    print_escaped(nota_party);
    fputs("</span>\n", stdout);
    fputs("      </div>\n", stdout);
    fputs("      <div class=\"candidate-symbol\">\n", stdout);
    print_symbol_svg("nota");
    fputs("      </div>\n", stdout);
    if (is_locomotor || is_cognitive || is_visual || is_low_vision) {
        printf("      <button type=\"button\" class=\"btn-listen-card\" data-listen-option=\"%d\" aria-label=\"Listen option %d\" data-i18n=\"btn_listen\">%s</button>\n",
               nota_num, nota_num, tr(lang, "Listen", "सुनें", "ಕೇಳಿ"));
    }
    if (is_cognitive) {
        printf("      <button type=\"button\" class=\"btn btn-primary btn-choose-one\" data-choose-one=\"%d\" data-i18n=\"btn_choose_this\">%s</button>\n",
               nota_num, tr(lang, "Choose this option", "यह विकल्प चुनें", "ಈ ಆಯ್ಕೆಯನ್ನು ಆರಿಸಿ"));
    }
    fputs("    </label>\n", stdout);
    fputs("  </div>\n", stdout);

    if (is_cognitive) {
        fputs("  <div class=\"cognitive-nav-controls\">\n", stdout);
        printf("    <button type=\"button\" id=\"btn-prev-card\" class=\"btn btn-secondary btn-large\" data-i18n=\"btn_prev_candidate\">%s</button>\n",
               tr(lang, "See previous candidate", "पिछला उम्मीदवार देखें", "ಹಿಂದಿನ ಅಭ್ಯರ್ಥಿಯನ್ನು ನೋಡಿ"));
        printf("    <button type=\"button\" id=\"btn-next-card\" class=\"btn btn-secondary btn-large\" data-i18n=\"btn_next_candidate\">%s</button>\n",
               tr(lang, "See next candidate", "अगला उम्मीदवार देखें", "ಮುಂದಿನ ಅಭ್ಯರ್ಥಿಯನ್ನು ನೋಡಿ"));
        fputs("  </div>\n", stdout);
    }

    fputs("  <div class=\"ballot-submit-bar\">\n", stdout);
    printf("    <a href=\"/vote.html\" class=\"btn btn-secondary btn-large\" data-i18n=\"btn_go_back\">%s</a>\n",
           tr(lang, "Go Back", "वापस जाएँ", "ಹಿಂದಕ್ಕೆ ಹೋಗಿ"));
    printf("    <button type=\"submit\" id=\"btn-review-choice\" class=\"btn btn-primary btn-xl\" data-i18n=\"btn_review_choice\">%s</button>\n",
           tr(lang, "Review Selected Choice", "चयनित विकल्प की समीक्षा करें", "ಆಯ್ಕೆ ಮಾಡಿದ ಅಭ್ಯರ್ಥಿಯನ್ನು ಪರಿಶೀಲಿಸಿ"));
    fputs("  </div>\n</form>\n", stdout);

    print_footer(lang);
}

static void render_review_page(LangCode lang, const VoterRecord *voter, const CandidateRecord *cands, int cand_count, int choice_id) {
    char tokens[128];
    categories_to_tokens(voter->categories, tokens, sizeof(tokens));

    print_header_and_nav(lang, tr(lang, "Review Your Vote", "अपने मत की समीक्षा करें", "ನಿಮ್ಮ ಮತವನ್ನು ಪರಿಶೀಲಿಸಿ"), "review", tokens);

    if (has_category(voter->categories, "HEARING")) {
        print_hearing_stepper(lang, 4);
    }

    const char *sel_name_en = "NOTA – None of the Above";
    const char *sel_party_en = "Official Ballot Option";
    const char *sel_name_hi = "नोटा (NOTA) – इनमें से कोई नहीं";
    const char *sel_party_hi = "आधिकारिक मतपत्र विकल्प";
    const char *sel_name_kn = "ನೋಟಾ (NOTA) – ಮೇಲಿನ ಯಾರೂ ಅಲ್ಲ";
    const char *sel_party_kn = "ಅಧಿಕೃತ ಮತಪತ್ರ ಆಯ್ಕೆ";
    const char *sel_symbol = "nota";
    const char *sel_photo = "";

    for (int i = 0; i < cand_count; i++) {
        if (cands[i].id == choice_id) {
            sel_name_en = cands[i].name_en;
            sel_party_en = cands[i].party_en;
            sel_name_hi = cands[i].name_hi;
            sel_party_hi = cands[i].party_hi;
            sel_name_kn = cands[i].name_kn;
            sel_party_kn = cands[i].party_kn;
            sel_symbol = cands[i].symbol_key;
            sel_photo = cands[i].photo;
            break;
        }
    }

    const char *display_name = tr(lang, sel_name_en, sel_name_hi, sel_name_kn);
    const char *display_party = tr(lang, sel_party_en, sel_party_hi, sel_party_kn);

    fputs("<section class=\"card-panel review-panel\" aria-live=\"polite\" id=\"review-summary-box\" "
          "data-choice-num=\"", stdout);
    printf("%d\" data-name-en=\"", choice_id);
    print_escaped(sel_name_en);
    fputs("\" data-party-en=\"", stdout);
    print_escaped(sel_party_en);
    fputs("\" data-name-hi=\"", stdout);
    print_escaped(sel_name_hi);
    fputs("\" data-party-hi=\"", stdout);
    print_escaped(sel_party_hi);
    fputs("\" data-name-kn=\"", stdout);
    print_escaped(sel_name_kn);
    fputs("\" data-party-kn=\"", stdout);
    print_escaped(sel_party_kn);
    fputs("\">\n", stdout);

    printf("  <h2 data-i18n=\"review_heading\">%s</h2>\n",
           tr(lang, "Review Your Selection", "अपने चयन की समीक्षा करें", "ನಿಮ್ಮ ಆಯ್ಕೆಯನ್ನು ಪರಿಶೀಲಿಸಿ"));
    printf("  <p class=\"review-lead\" data-i18n=\"you_selected_prefix\">%s</p>\n",
           tr(lang, "You selected:", "आपने चुना है:", "ನೀವು ಆಯ್ಕೆ ಮಾಡಿರುವುದು:"));

    fputs("  <div class=\"selected-card\">\n", stdout);
    if (sel_photo[0] != '\0') {
        fputs("    <img src=\"", stdout);
        print_escaped(sel_photo);
        fputs("\" alt=\"", stdout);
        print_escaped(sel_name_en);
        fputs("\" class=\"candidate-photo\" onerror=\"this.style.display='none'\">\n", stdout);
    } else {
        fputs("    <div class=\"candidate-photo-wrap nota-box\" aria-hidden=\"true\">NOTA</div>\n", stdout);
    }
    fputs("    <div class=\"selected-details\">\n", stdout);
    fputs("      <h3 class=\"selected-name\">", stdout);
    print_escaped(display_name);
    fputs("</h3>\n", stdout);
    fputs("      <p class=\"selected-party\">", stdout);
    print_escaped(display_party);
    fputs("</p>\n", stdout);
    fputs("    </div>\n", stdout);
    fputs("    <div class=\"selected-symbol\">\n", stdout);
    print_symbol_svg(sel_symbol);
    fputs("    </div>\n", stdout);
    fputs("  </div>\n", stdout);

    fputs("  <div class=\"review-actions\">\n", stdout);
    fputs("    <form method=\"POST\" action=\"/cgi-bin/voting.cgi\" id=\"confirmVoteForm\">\n"
          "      <input type=\"hidden\" name=\"action\" value=\"confirm\">\n", stdout);
    fputs("      <input type=\"hidden\" name=\"udid\" value=\"", stdout);
    print_escaped(voter->udid);
    fputs("\">\n", stdout);
    printf("      <input type=\"hidden\" name=\"choice\" value=\"%d\">\n", choice_id);
    printf("      <input type=\"hidden\" name=\"lang\" value=\"%s\" class=\"lang-hidden-input\">\n", lang_code_str(lang));
    printf("      <button type=\"submit\" id=\"btn-confirm-vote\" class=\"btn btn-confirm btn-xl\" data-i18n=\"btn_confirm_vote\">%s</button>\n",
           tr(lang, "Confirm Vote", "मत की पुष्टि करें", "ಮತವನ್ನು ದೃಢೀಕರಿಸಿ"));
    fputs("    </form>\n", stdout);

    fputs("    <form method=\"POST\" action=\"/cgi-bin/voting.cgi\" id=\"changeVoteForm\">\n"
          "      <input type=\"hidden\" name=\"action\" value=\"ballot\">\n", stdout);
    fputs("      <input type=\"hidden\" name=\"udid\" value=\"", stdout);
    print_escaped(voter->udid);
    fputs("\">\n", stdout);
    printf("      <input type=\"hidden\" name=\"lang\" value=\"%s\" class=\"lang-hidden-input\">\n", lang_code_str(lang));
    printf("      <button type=\"submit\" id=\"btn-change-vote\" class=\"btn btn-secondary btn-xl\" data-i18n=\"btn_change_choice\">%s</button>\n",
           tr(lang, "Change Selection", "चयन बदलें", "ಆಯ್ಕೆಯನ್ನು ಬದಲಾಯಿಸಿ"));
    fputs("    </form>\n", stdout);
    fputs("  </div>\n</section>\n", stdout);

    print_footer(lang);
}

static void render_thankyou_page(LangCode lang, const char *receipt, const char *tokens) {
    print_header_and_nav(lang, tr(lang, "Vote Recorded", "मत दर्ज हो गया", "ಮತ ದಾಖಲಾಗಿದೆ"), "thankyou", tokens);

    if (strstr(tokens, "HEARING") != NULL) {
        print_hearing_stepper(lang, 4);
    }

    fputs("<section class=\"card-panel thankyou-panel\" aria-live=\"polite\">\n", stdout);
    fputs("  <div class=\"success-check\" aria-hidden=\"true\">"
          "<svg viewBox=\"0 0 64 64\" width=\"64\" height=\"64\"><circle cx=\"32\" cy=\"32\" r=\"30\" fill=\"#ECF7F0\" stroke=\"#116B2D\" stroke-width=\"3\"/>"
          "<path d=\"M20 33 L28 41 L45 23\" fill=\"none\" stroke=\"#116B2D\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>"
          "</div>\n", stdout);
    printf("  <h2 class=\"thankyou-title\" data-i18n=\"thankyou_headline\">%s</h2>\n",
           tr(lang, "Thank you for voting. Every vote counts.", "मतदान करने के लिए धन्यवाद। हर वोट मायने रखता है।", "ಮತದಾನ ಮಾಡಿದ್ದಕ್ಕಾಗಿ ಧನ್ಯವಾದಗಳು. ಪ್ರತಿ ಮತವೂ ಮಹತ್ವದ್ದಾಗಿದೆ."));

    fputs("  <div class=\"receipt-box\">\n", stdout);
    printf("    <span class=\"receipt-label\" data-i18n=\"receipt_label\">%s</span>\n",
           tr(lang, "Confirmation Receipt Number", "पुष्टि रसीद संख्या", "ದೃಢೀಕರಣ ರಸೀದಿ ಸಂಖ್ಯೆ"));
    printf("    <strong class=\"receipt-code\">%s</strong>\n", receipt);
    fputs("  </div>\n", stdout);

    printf("  <p class=\"secrecy-note\" data-i18n=\"receipt_secrecy\">%s</p>\n",
           tr(lang,
              "For your privacy, this receipt number is randomly generated and is never linked to your candidate choice.",
              "आपकी गोपनीयता के लिए, यह रसीद संख्या यादृच्छिक रूप से बनाई गई है और आपके उम्मीदवार चयन से कभी जुड़ी नहीं होती है।",
              "ನಿಮ್ಮ ಗೌಪ್ಯತೆಗಾಗಿ, ಈ ರಸೀದಿ ಸಂಖ್ಯೆಯನ್ನು ಯಾದೃಚ್ಛಿಕವಾಗಿ ರಚಿಸಲಾಗಿದೆ ಮತ್ತು ನಿಮ್ಮ ಅಭ್ಯರ್ಥಿ ಆಯ್ಕೆಗೆ ಎಂದಿಗೂ ಲಿಂಕ್ ಮಾಡಲಾಗಿಲ್ಲ."));

    fputs("  <div class=\"form-actions\">\n", stdout);
    printf("    <a href=\"/index.html\" class=\"btn btn-primary btn-xl\" data-i18n=\"btn_back_home\">%s</a>\n",
           tr(lang, "Back to Home", "होम पेज पर लौटें", "ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ"));
    fputs("  </div>\n</section>\n", stdout);

    print_footer(lang);
}

int main(void) {
    char input_buf[MAX_POST_BODY + 1];
    input_buf[0] = '\0';

    const char *method = getenv("REQUEST_METHOD");
    if (method && strcasecmp(method, "POST") == 0) {
        const char *cl_str = getenv("CONTENT_LENGTH");
        long cl = cl_str ? strtol(cl_str, NULL, 10) : 0;
        if (cl > 0) {
            if (cl > MAX_POST_BODY) cl = MAX_POST_BODY;
            size_t nread = fread(input_buf, 1, (size_t)cl, stdin);
            input_buf[nread] = '\0';
        }
    } else {
        const char *qs = getenv("QUERY_STRING");
        if (qs) {
            snprintf(input_buf, sizeof(input_buf), "%s", qs);
        }
    }

    char action[32], udid_raw[64], udid[32], choice_str[16], lang_str[16];
    get_param(input_buf, "action", action, sizeof(action));
    get_param(input_buf, "udid", udid_raw, sizeof(udid_raw));
    get_param(input_buf, "choice", choice_str, sizeof(choice_str));
    get_param(input_buf, "lang", lang_str, sizeof(lang_str));

    LangCode lang = parse_lang(lang_str);
    normalize_udid(udid_raw, udid, sizeof(udid));

    if (action[0] == '\0') {
        snprintf(action, sizeof(action), "verify");
    }

    if (!is_valid_udid_format(udid)) {
        render_error_page(lang, "err_invalid_format",
                          "Please enter a valid 18-character alphanumeric UDID (for example: KA2919880045123401).",
                          "कृपया एक मान्य 18-अक्षरों का UDID दर्ज करें (उदाहरण: KA2919880045123401)।",
                          "ದಯವಿಟ್ಟು ಮಾನ್ಯವಾದ 18-ಅಕ್ಷರಗಳ UDID ನಮೂದಿಸಿ (ಉದಾಹರಣೆ: KA2919880045123401).",
                          udid_raw);
        return 0;
    }

    VoterRecord voters[MAX_VOTERS];
    int voter_count = load_voters(voters, MAX_VOTERS);
    if (voter_count < 0) {
        render_error_page(lang, "err_system",
                          "Voter verification service is temporarily unavailable. Please contact a polling official.",
                          "मतदाता सत्यापन सेवा अस्थायी रूप से अनुपलब्ध है। कृपया मतदान अधिकारी से संपर्क करें।",
                          "ಮತದಾರರ ಪರಿಶೀಲನೆ ಸೇವೆ ತಾತ್ಕಾಲಿಕವಾಗಿ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತಗಟ್ಟೆ ಅಧಿಕಾರಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ.",
                          udid);
        return 0;
    }

    int idx = -1;
    for (int i = 0; i < voter_count; i++) {
        if (strcmp(voters[i].udid, udid) == 0) {
            idx = i;
            break;
        }
    }

    if (idx < 0) {
        render_error_page(lang, "err_not_found",
                          "This UDID was not found in the active electoral roll. Please check the 18 characters and try again.",
                          "यह UDID सक्रिय मतदाता सूची में नहीं मिला। कृपया सभी 18 अक्षर जाँचकर पुनः प्रयास करें।",
                          "ಈ UDID ಸಕ್ರಿಯ ಮತದಾರರ ಪಟ್ಟಿಯಲ್ಲಿ ಕಂಡುಬಂದಿಲ್ಲ. ದಯವಿಟ್ಟು 18 ಅಕ್ಷರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
                          udid);
        return 0;
    }

    if (voters[idx].eligible != 1) {
        render_error_page(lang, "err_not_eligible",
                          "This UDID is registered, but is currently marked as not eligible for this general election.",
                          "यह UDID पंजीकृत है, लेकिन वर्तमान में इस आम चुनाव के लिए पात्र नहीं है।",
                          "ಈ UDID ನೋಂದಾಯಿಸಲ್ಪಟ್ಟಿದೆ, ಆದರೆ ಪ್ರಸ್ತುತ ಈ ಸಾರ್ವತ್ರಿಕ ಚುನಾವಣೆಗೆ ಅರ್ಹವಾಗಿಲ್ಲ.",
                          udid);
        return 0;
    }

    if (voters[idx].has_voted != 0) {
        render_error_page(lang, "err_already_voted",
                          "A vote has already been recorded for this UDID. Each citizen may vote only once.",
                          "इस UDID से मतदान पहले ही दर्ज किया जा चुका है। प्रत्येक नागरिक केवल एक बार वोट दे सकता है।",
                          "ಈ UDID ಗಾಗಿ ಮತವನ್ನು ಈಗಾಗಲೇ ದಾಖಲಿಸಲಾಗಿದೆ. ಪ್ರತಿಯೊಬ್ಬ ನಾಗರಿಕರು ಒಮ್ಮೆ ಮಾತ್ರ ಮತ ಚಲಾಯಿಸಬಹುದು.",
                          udid);
        return 0;
    }

    CandidateRecord cands[MAX_CANDIDATES];
    int cand_count = load_candidates(cands, MAX_CANDIDATES);
    if (cand_count <= 0) {
        render_error_page(lang, "err_system",
                          "Ballot data could not be loaded. Please contact a polling official.",
                          "मतपत्र विवरण लोड नहीं हो सका। कृपया मतदान अधिकारी से संपर्क करें।",
                          "ಮತಪತ್ರದ ವಿವರಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಅಧಿಕಾರಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ.",
                          udid);
        return 0;
    }

    if (strcmp(action, "verify") == 0) {
        render_verified_page(lang, &voters[idx]);
    } else if (strcmp(action, "ballot") == 0) {
        render_ballot_page(lang, &voters[idx], cands, cand_count);
    } else if (strcmp(action, "review") == 0) {
        int choice_id = atoi(choice_str);
        if (choice_id < 1 || choice_id > cand_count + 1) {
            render_ballot_page(lang, &voters[idx], cands, cand_count);
            return 0;
        }
        render_review_page(lang, &voters[idx], cands, cand_count, choice_id);
    } else if (strcmp(action, "confirm") == 0) {
        int choice_id = atoi(choice_str);
        if (choice_id < 1 || choice_id > cand_count + 1) {
            render_ballot_page(lang, &voters[idx], cands, cand_count);
            return 0;
        }
        voters[idx].has_voted = 1;
        if (save_voters(voters, voter_count) != 0 || record_anonymous_vote(choice_id) != 0) {
            render_error_page(lang, "err_system",
                              "Your vote could not be saved due to a system write error. Please alert a polling official.",
                              "सिस्टम त्रुटि के कारण आपका मत सहेजा नहीं जा सका। कृपया मतदान अधिकारी को सूचित करें।",
                              "ಸಿಸ್ಟಮ್ ದೋಷದಿಂದಾಗಿ ನಿಮ್ಮ ಮತವನ್ನು ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಅಧಿಕಾರಿಗೆ ತಿಳಿಸಿ.",
                              udid);
            return 0;
        }
        char tokens[128];
        char receipt[32];
        categories_to_tokens(voters[idx].categories, tokens, sizeof(tokens));
        generate_receipt(receipt, sizeof(receipt));
        render_thankyou_page(lang, receipt, tokens);
    } else {
        render_verified_page(lang, &voters[idx]);
    }

    return 0;
}
