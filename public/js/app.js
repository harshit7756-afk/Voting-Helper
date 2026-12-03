(function () {
  "use strict";

  document.body.classList.add("has-js");

  var I18N = {
    en: {
      skip_to_content: "Skip to main content",
      site_header_title: "Voting Helper – Accessible Voting for Every Indian Citizen",
      nav_home: "Home",
      nav_how: "How It Works",
      nav_vote: "Vote Now",
      nav_access: "Accessibility Features",
      nav_faqs: "FAQs",
      nav_contact: "Help & Contact",
      a11y_tools: "Accessibility Tools:",
      btn_contrast: "High Contrast",
      btn_read_aloud: "Read Aloud",
      btn_stop_reading: "Stop Reading",
      footer_motto: "Every citizen. Every vote. Every time.",
      footer_helpline: "National Voter Helpline: 1950 (Toll-Free)",
      footer_fictional: "All candidates and parties shown are fictional.",

      /* Home page */
      hero_kicker: "General Election Accessible Voting Portal",
      hero_headline: "Every Vote Counts",
      hero_subtitle: "Your voice. Your right. Your independence.",
      hero_desc: "A barrier-free voting service built for Indian citizens with disabilities. Enter your 18-character Unique Disability ID (UDID) and your ballot adapts automatically to your needs.",
      hero_cta_vote: "Vote Now",
      hero_cta_how: "How It Works",
      hero_photo_caption: "Election officials assisting a citizen at an accessible Indian polling booth",

      home_values_title: "Inclusive Democracy in Action",
      home_values_sub: "Designed around dignity, privacy, and independent participation for every voter.",
      card1_title: "Every Vote Counts",
      card1_desc: "Equal participation in India's general elections, regardless of visual, hearing, locomotor, speech, or cognitive needs.",
      card2_title: "No Voter Left Behind",
      card2_desc: "Every registered voter with a valid UDID receives automatic assistance tailored to their exact accessibility profile.",
      card3_title: "Vote Independently, Vote Privately",
      card3_desc: "Cast your ballot yourself with voice guidance, large targets, or calm single-card screens without revealing your choice.",
      card4_title: "Democracy Belongs to Everyone",
      card4_desc: "Multilingual support in English, Hindi, and Kannada with full keyboard and switch accessibility.",

      home_steps_title: "How It Works in Four Simple Steps",
      home_steps_sub: "From identity check to secret ballot confirmation in under two minutes.",
      step1_title: "1. Enter Your UDID",
      step1_desc: "Type your 18-character Unique Disability ID to confirm your registration and eligibility.",
      step2_title: "2. Automatic Setup",
      step2_desc: "Your ballot configures audio, contrast, button spacing, or calm layout automatically.",
      step3_title: "3. Make Your Choice",
      step3_desc: "Choose from the candidates or NOTA using keyboard, touch, switch, or mouse.",
      step4_title: "4. Review & Confirm",
      step4_desc: "Verify your selection, confirm your vote, and receive a private confirmation receipt.",

      rights_title: "Know Your Rights as an Indian Voter",
      rights_sub: "Under Indian election law and the Rights of Persons with Disabilities Act, every eligible citizen has the right to accessible voting.",
      right1_title: "Right to Accessible Polling",
      right1_desc: "You are entitled to barrier-free voting tools, ramps, tactile guides, and priority entry without queues.",
      right2_title: "Right to Secret Ballot",
      right2_desc: "No official, companion, or system record may link your identity or receipt number to the candidate you choose.",
      right3_title: "Right to Assistive Support",
      right3_desc: "You may vote independently using assistive tools or request trained polling personnel when needed.",
      right4_title: "Right to Multilingual Clarity",
      right4_desc: "All candidate details, party symbols, and voting instructions must be clear in your preferred language.",

      /* How It Works Page */
      how_page_title: "How Accessible Voting Works",
      how_page_sub: "A clear, guided four-step journey from UDID verification to your secret ballot receipt.",
      how_detail1_title: "Step 1: Verify Your 18-Character UDID",
      how_detail1_desc: "Enter your official Unique Disability ID on the Vote Now page. Our verification registry checks that your ID is active, eligible for this election, and has not already been used to cast a vote.",
      how_detail2_title: "Step 2: Instant Ballot Adaptation",
      how_detail2_desc: "You never have to search through complicated settings menus. As soon as your UDID is verified, the ballot automatically turns on the exact visual, audio, spacing, or simplified layout matching your profile.",
      how_detail3_title: "Step 3: Private Candidate Selection",
      how_detail3_desc: "Review all five constituency candidates and the NOTA (None of the Above) option. Each entry clearly shows the candidate portrait, party name, and official symbol.",
      how_detail4_title: "Step 4: Two-Step Review & Secret Receipt",
      how_detail4_desc: "Before your vote is recorded, you review your chosen candidate and press Confirm. You receive a random confirmation receipt number that is never linked to your vote.",

      /* Verification Page (vote.html) */
      verify_title: "Voter Verification",
      verify_intro: "Enter your 18-character Unique Disability ID (UDID) to verify your eligibility and automatically configure your accessible ballot.",
      udid_input_label: "Enter 18-character Unique Disability ID (UDID)",
      udid_format_hint: "Format: 2 state letters + 16 digits (18 characters total, no spaces). Example: KA2919880045123401",
      btn_verify_udid: "Verify UDID & Continue",
      sample_ids_title: "Try a Sample UDID",
      sample_ids_desc: "Select any sample ID below to fill the verification box and experience how the ballot adapts automatically.",
      btn_use_sample: "Use ID",
      sample_cat_visual: "Visual Impairment / Blindness (Aarav Sharma)",
      sample_cat_lowvision: "Low Vision (Kavita Deshmukh)",
      sample_cat_locomotor: "Locomotor Disability (Suresh Verma)",
      sample_cat_hearing: "Hearing Impairment / Deaf (Divya Subramanian)",
      sample_cat_cognitive: "Cognitive / Intellectual Disability (Rohan Menon)",
      sample_cat_speech: "Speech Impairment (Neha Tiwari)",
      sample_cat_multiple: "Multiple Disabilities: Visual + Locomotor (Prakash Patel)",
      sample_cat_ineligible: "Not Eligible Sample (Arjun Sen)",
      sample_cat_voted: "Already Voted Sample (Sunita Rathore)",

      /* Accessibility Features Page */
      acc_page_title: "Automatic Accessibility Features",
      acc_page_sub: "Every ballot automatically adapts to the disability category linked to your UDID — no manual setup required.",
      acc_a_title: "A. Visual Impairment & Blindness",
      acc_a_desc: "Starts automatic voice read-aloud of welcome guidance, every candidate, party, and NOTA in your chosen language. Includes full keyboard control (1–6 to select, Enter to confirm, R to repeat, B to go back, Space to pause) and black-and-yellow high contrast.",
      acc_b_title: "B. Low Vision",
      acc_b_desc: "Activates extra-large bold typography, enlarged candidate portraits and party symbols, high-contrast surfaces by default, and optional or automatic audio readout.",
      acc_c_title: "C. Locomotor Disability / Limited Hand Movement",
      acc_c_desc: "Renders extra-large candidate cards and confirmation buttons with wide spacing to prevent accidental taps, clean Tab and Enter switch navigation, zero dwell-time requirements, and a Listen button on each card.",
      acc_d_title: "D. Hearing Impairment / Deaf",
      acc_d_desc: "Zero reliance on audio. Displays large on-screen instructions, a visual Step 1 to 4 progress bar, sign-language gesture icons, and visual colour-flash notifications on selection.",
      acc_e_title: "E. Cognitive / Intellectual Disability / Autism",
      acc_e_desc: "Switches to a calm soft blue-and-green colour palette, short plain-language sentences, one candidate card at a time with Choose and Next buttons, optional Listen audio, and a Need Help official call button.",
      acc_f_title: "F. Speech Impairment",
      acc_f_desc: "Requires zero speaking or voice commands at any step. Voting works entirely through clear icons, readable labels, and one-tap or keyboard selection.",
      acc_g_title: "G. Multiple Disabilities",
      acc_g_desc: "Automatically combines adaptations when more than one disability is listed — for example, combining automatic audio and keyboard shortcuts with extra-large wide-spaced buttons.",

      /* FAQs Page (10 questions) */
      faqs_title: "Frequently Asked Questions",
      faqs_sub: "Clear answers about UDID verification, ballot secrecy, accessibility modes, and official support.",
      faq1_q: "1. What is a UDID and where do I find mine?",
      faq1_a: "UDID stands for Unique Disability ID, an 18-character national identification number issued to Indian citizens with disabilities. It is printed on the front of your official UDID card.",
      faq2_q: "2. Who can use Voting Helper?",
      faq2_a: "Any Indian citizen registered on the electoral roll with a valid, eligible 18-character UDID can use this accessible voting portal.",
      faq3_q: "3. Do I need to turn on accessibility settings manually?",
      faq3_a: "No. Once your UDID is verified, the website automatically detects your disability category and adjusts contrast, voice guidance, button spacing, or simplified layout for you.",
      faq4_q: "4. Is my vote completely secret?",
      faq4_a: "Yes. Your UDID is used only to check eligibility and prevent duplicate voting. Your vote choice is recorded anonymously, and your confirmation receipt number is never linked to your candidate choice.",
      faq5_q: "5. What if I forget my UDID?",
      faq5_a: "You can retrieve your 18-character UDID at your local polling assistance desk or by calling the Toll-Free National Voter Helpline at 1950 with your voter details.",
      faq6_q: "6. Can I get human help if I need it?",
      faq6_a: "Yes. Trained polling officials are available at every accessible booth and via Helpline 1950 to help with login or booth guidance while protecting your ballot privacy.",
      faq7_q: "7. Which languages are supported?",
      faq7_a: "Every page, candidate name, party name, error message, and voice announcement is fully available in English, Hindi (हिन्दी), and Kannada (ಕನ್ನಡ).",
      faq8_q: "8. What if I have more than one disability?",
      faq8_a: "If your UDID profile lists multiple disabilities, the ballot automatically combines all matching features — such as voice guidance together with extra-large spaced buttons.",
      faq9_q: "9. Can I change my choice before submitting my vote?",
      faq9_a: "Yes. After selecting a candidate, you are shown a clear Review screen where you can choose either Confirm Vote or Change Selection.",
      faq10_q: "10. What does NOTA mean on the ballot?",
      faq10_a: "NOTA stands for 'None of the Above'. It is the last option on every Indian general-election ballot if you wish to record your vote without choosing any listed candidate.",

      /* Contact Page */
      contact_title: "Help & Contact",
      contact_sub: "Reach our accessible voting support desk for UDID assistance, polling booth arrangements, or official helpline guidance.",
      contact_helpline_title: "24x7 Accessible Voter Helpline",
      contact_phone_label: "Toll-Free Helpline:",
      contact_phone_val: "1950 (All India, accessible support desk)",
      contact_hours_label: "Support Hours:",
      contact_hours_val: "Daily, 7:00 AM – 10:00 PM IST (24 hours on polling days)",
      contact_email_label: "Official Assistance Desk:",
      contact_email_val: "accessible-help@votinghelper.gov.in",
      contact_form_title: "Send an Assistance Request",
      contact_name_label: "Your Full Name",
      contact_udid_label: "UDID Number (Optional, 18 characters)",
      contact_topic_label: "How can we help?",
      contact_topic_1: "UDID verification or eligibility question",
      contact_topic_2: "Accessibility equipment or booth assistance",
      contact_topic_3: "Language or audio guidance feedback",
      contact_msg_label: "Message",
      btn_send_request: "Submit Request",
      contact_sent_msg: "Thank you. Your assistance request has been received by our support desk. For urgent help on election day, please call 1950.",

      /* CGI Dynamic Keys */
      verify_error_heading: "Unable to Verify UDID",
      err_invalid_format: "Please enter a valid 18-character alphanumeric UDID (for example: KA2919880045123401).",
      err_not_found: "This UDID was not found in the active electoral roll. Please check the 18 characters and try again.",
      err_not_eligible: "This UDID is registered, but is currently marked as not eligible for this general election.",
      err_already_voted: "A vote has already been recorded for this UDID. Each citizen may vote only once.",
      err_system: "Voter verification service is temporarily unavailable. Please contact a polling official.",
      btn_back_verify: "View Sample IDs",
      verified_kicker: "UDID Verified Successfully",
      ballot_ready_msg: "Your ballot has been set up for you.",
      label_voter_name: "Voter Name",
      label_constituency: "Constituency",
      label_disability_cat: "Detected Assistance Profile",
      assist_notice_visual: "High-contrast display and automatic voice guidance are now active. Press Enter or select Proceed to Ballot.",
      assist_notice_cognitive: "We have prepared a calm, easy-to-read ballot. You will see one candidate at a time.",
      btn_proceed_ballot: "Proceed to Ballot",
      ballot_title: "Official General Election Ballot",
      ballot_subtitle: "Select one option below. Your selection stays completely private.",
      keyboard_guide_visual: "Keyboard Controls: Press 1 to 6 to select a candidate, Enter to review, R to repeat list, Space to pause/resume voice, B to go back.",
      btn_repeat_audio: "Repeat Ballot Audio (R)",
      hearing_ballot_hint: "Visual Notice: Tap a candidate card below, then select Review Selected Choice at the bottom.",
      btn_need_help_official: "Need help? Call an official",
      official_help_text: "A polling official can assist you privately, or call Toll-Free Voter Helpline 1950.",
      btn_listen: "Listen",
      btn_choose_this: "Choose this candidate",
      btn_prev_candidate: "See previous candidate",
      btn_next_candidate: "See next candidate",
      btn_go_back: "Go Back",
      btn_review_choice: "Review Selected Choice",
      review_heading: "Review Your Selection",
      you_selected_prefix: "You selected:",
      btn_confirm_vote: "Confirm Vote",
      btn_change_choice: "Change Selection",
      thankyou_headline: "Thank you for voting. Every vote counts.",
      receipt_label: "Confirmation Receipt Number",
      receipt_secrecy: "For your privacy, this receipt number is randomly generated and is never linked to your candidate choice.",
      btn_back_home: "Back to Home",
      hearing_step_banner: "Visual Step Guide — Step",
      stepper_1: "1. Verify ID",
      stepper_2: "2. Ballot Setup",
      stepper_3: "3. Choose Candidate",
      stepper_4: "4. Confirm & Receipt"
    },
    hi: {
      skip_to_content: "मुख्य सामग्री पर जाएँ",
      site_header_title: "वोटिंग हेल्पर – प्रत्येक भारतीय नागरिक के लिए सुलभ मतदान",
      nav_home: "होम",
      nav_how: "यह कैसे काम करता है",
      nav_vote: "अभी मतदान करें",
      nav_access: "सुलभता सुविधाएँ",
      nav_faqs: "सामान्य प्रश्न",
      nav_contact: "सहायता एवं संपर्क",
      a11y_tools: "सुलभता उपकरण:",
      btn_contrast: "उच्च कंट्रास्ट",
      btn_read_aloud: "जोर से पढ़ें",
      btn_stop_reading: "पढ़ना रोकें",
      footer_motto: "हर नागरिक। हर वोट। हर बार।",
      footer_helpline: "राष्ट्रीय मतदाता हेल्पलाइन: 1950 (टोल-फ्री)",
      footer_fictional: "दिखाए गए सभी उम्मीदवार और राजनीतिक दल काल्पनिक हैं।",

      hero_kicker: "आम चुनाव सुलभ मतदान पोर्टल",
      hero_headline: "हर वोट मायने रखता है",
      hero_subtitle: "आपकी आवाज़। आपका अधिकार। आपकी स्वतंत्रता।",
      hero_desc: "दिव्यांग भारतीय नागरिकों के लिए निर्मित एक बाधा-मुक्त मतदान सेवा। अपना 18-अक्षरों का विशिष्ट दिव्यांगता पहचान पत्र (UDID) दर्ज करें और आपका मतपत्र स्वतः आपकी आवश्यकता के अनुसार तैयार हो जाएगा।",
      hero_cta_vote: "अभी मतदान करें",
      hero_cta_how: "यह कैसे काम करता है",
      hero_photo_caption: "सुलभ भारतीय मतदान केंद्र पर नागरिक की सहायता करते चुनाव अधिकारी",

      home_values_title: "समावेशी लोकतंत्र की पहल",
      home_values_sub: "हर मतदाता के सम्मान, गोपनीयता और स्वतंत्र भागीदारी के लिए निर्मित।",
      card1_title: "हर वोट मायने रखता है",
      card1_desc: "दृष्टि, श्रवण, चलन, वाक् या संज्ञानात्मक आवश्यकताओं की परवाह किए बिना भारत के आम चुनावों में समान भागीदारी।",
      card2_title: "कोई भी मतदाता पीछे न छूटे",
      card2_desc: "मान्य UDID वाले प्रत्येक पंजीकृत मतदाता को उसकी श्रेणी के अनुसार स्वतः उपयुक्त सहायता मिलती है।",
      card3_title: "स्वतंत्र और गोपनीय मतदान",
      card3_desc: "आवाज़ मार्गदर्शन, बड़े बटन या शांत स्क्रीन के साथ अपनी पसंद पूरी तरह गुप्त रखकर स्वयं वोट दें।",
      card4_title: "लोकतंत्र सभी का है",
      card4_desc: "अंग्रेजी, हिन्दी और कन्नड़ भाषाओं में पूर्ण कीबोर्ड एवं स्विच सहायता के साथ उपलब्ध।",

      home_steps_title: "चार सरल चरणों में मतदान प्रक्रिया",
      home_steps_sub: "पहचान सत्यापन से लेकर गोपनीय मतदान रसीद तक केवल दो मिनट में।",
      step1_title: "1. अपना UDID दर्ज करें",
      step1_desc: "पंजीकरण और पात्रता की पुष्टि के लिए अपना 18-अक्षरों का UDID दर्ज करें।",
      step2_title: "2. स्वतः अनुकूलन",
      step2_desc: "आपका मतपत्र ऑडियो, कंट्रास्ट, बटन आकार या सरल दृश्य स्वतः सेट कर देता है।",
      step3_title: "3. अपना विकल्प चुनें",
      step3_desc: "कीबोर्ड, टच, स्विच या माउस से उम्मीदवारों या नोटा (NOTA) का चयन करें।",
      step4_title: "4. समीक्षा और पुष्टि",
      step4_desc: "अपने चयन की जांच करें, वोट की पुष्टि करें और एक गोपनीय रसीद प्राप्त करें।",

      rights_title: "भारतीय मतदाता के रूप में अपने अधिकार जानें",
      rights_sub: "भारतीय चुनाव कानून और दिव्यांगजन अधिकार अधिनियम के तहत हर पात्र नागरिक को सुलभ मतदान का अधिकार है।",
      right1_title: "सुलभ मतदान का अधिकार",
      right1_desc: "आपको बिना कतार प्राथमिकता प्रवेश, रैंप, स्पर्श मार्गदर्शिका और सुलभ मतदान उपकरणों का अधिकार है।",
      right2_title: "गोपनीय मतदान का अधिकार",
      right2_desc: "कोई भी अधिकारी, सहायक या सिस्टम आपकी पहचान या रसीद को आपके चुने गए उम्मीदवार से नहीं जोड़ सकता।",
      right3_title: "सहायक तकनीक का अधिकार",
      right3_desc: "आप सहायक सुविधाओं से स्वयं मतदान कर सकते हैं या आवश्यकता होने पर प्रशिक्षित कर्मी की मदद ले सकते हैं।",
      right4_title: "बहुभाषी स्पष्टता का अधिकार",
      right4_desc: "सभी उम्मीदवार विवरण, चुनाव चिह्न और निर्देश आपकी पसंदीदा भाषा में स्पष्ट होने चाहिए।",

      how_page_title: "सुलभ मतदान कैसे काम करता है",
      how_page_sub: "UDID सत्यापन से लेकर आपकी गोपनीय मतदान रसीद तक की चार-चरणीय मार्गदर्शिका।",
      how_detail1_title: "चरण 1: अपना 18-अक्षरों का UDID सत्यापित करें",
      how_detail1_desc: "अभी मतदान करें पृष्ठ पर अपना आधिकारिक UDID दर्ज करें। हमारी प्रणाली जांचती है कि आपकी आईडी सक्रिय है, पात्र है और उससे पहले मतदान नहीं हुआ है।",
      how_detail2_title: "चरण 2: त्वरित मतपत्र अनुकूलन",
      how_detail2_desc: "आपको किसी जटिल सेटिंग मेनू को खोजने की आवश्यकता नहीं है। सत्यापन होते ही मतपत्र स्वतः आपकी श्रेणी के अनुसार दृश्य, ध्वनि या बड़े बटन चालू कर देता है।",
      how_detail3_title: "चरण 3: गोपनीय उम्मीदवार चयन",
      how_detail3_desc: "पाँचों उम्मीदवारों और नोटा (NOTA) विकल्प को देखें। प्रत्येक कार्ड पर फोटो, दल का नाम और चुनाव चिह्न स्पष्ट रूप से दिखता है।",
      how_detail4_title: "चरण 4: दो-चरणीय समीक्षा और रसीद",
      how_detail4_desc: "मत दर्ज करने से पहले आपको समीक्षा पृष्ठ दिखता है। पुष्टि के बाद एक यादृच्छिक रसीद संख्या मिलती है जो आपके वोट से कभी जुड़ी नहीं होती।",

      verify_title: "मतदाता सत्यापन",
      verify_intro: "अपनी पात्रता की पुष्टि करने और अपने सुलभ मतपत्र को स्वतः तैयार करने के लिए 18-अक्षरों का UDID दर्ज करें।",
      udid_input_label: "18-अक्षरों का विशिष्ट दिव्यांगता पहचान पत्र (UDID) दर्ज करें",
      udid_format_hint: "प्रारूप: 2 राज्य अक्षर + 16 अंक (कुल 18 अक्षर, बिना स्पेस)। उदाहरण: KA2919880045123401",
      btn_verify_udid: "UDID सत्यापित करें और आगे बढ़ें",
      sample_ids_title: "नमूना UDID आज़माएँ",
      sample_ids_desc: "मतपत्र के स्वतः अनुकूलन का अनुभव करने के लिए नीचे किसी भी नमूना आईडी का चयन करें।",
      btn_use_sample: "आईडी भरें",
      sample_cat_visual: "दृष्टि बाधिता / नेत्रहीनता (आरव शर्मा)",
      sample_cat_lowvision: "कम दृष्टि (कविता देशमुख)",
      sample_cat_locomotor: "चलन-अक्षमता (सुरेश वर्मा)",
      sample_cat_hearing: "श्रवण बाधिता (दिव्या सुब्रमण्यम)",
      sample_cat_cognitive: "संज्ञानात्मक / बौद्धिक दिव्यांगता (रोहन मेनन)",
      sample_cat_speech: "वाक् बाधिता (नेहा तिवारी)",
      sample_cat_multiple: "बहु-दिव्यांगता: दृष्टि + चलन (प्रकाश पटेल)",
      sample_cat_ineligible: "अपात्र नमूना (अर्जुन सेन)",
      sample_cat_voted: "पहले से मतदान किया नमूना (सुनीता राठौर)",

      acc_page_title: "स्वचालित सुलभता सुविधाएँ",
      acc_page_sub: "आपकी UDID श्रेणी के अनुसार हर मतपत्र स्वतः अनुकूलित हो जाता है — किसी मैनुअल सेटिंग की आवश्यकता नहीं है।",
      acc_a_title: "A. दृष्टि बाधिता और नेत्रहीनता",
      acc_a_desc: "मतपत्र खुलते ही चुनी गई भाषा में स्वागत संदेश, सभी उम्मीदवारों और नोटा को स्वतः पढ़कर सुनाता है। पूर्ण कीबोर्ड नियंत्रण (1–6 चुनने के लिए, Enter पुष्टि, R दोहराने, B वापस, Space रोकने हेतु) और काला-पीला उच्च कंट्रास्ट।",
      acc_b_title: "B. कम दृष्टि",
      acc_b_desc: "डिफ़ॉल्ट रूप से अतिरिक्त बड़े मोटे अक्षर, बड़े उम्मीदवार फोटो और चुनाव चिह्न, उच्च कंट्रास्ट थीम और ध्वनि सहायता सक्रिय करता है।",
      acc_c_title: "C. चलन-अक्षमता / सीमित हाथ संचालन",
      acc_c_desc: "गलत टैप से बचने के लिए बहुत बड़े बटन और चौड़ा अंतर, बिना किसी समय-दबाव के दो-चरणीय पुष्टि, Tab व Enter नेविगेशन और प्रत्येक कार्ड पर 'सुनें' बटन।",
      acc_d_title: "D. श्रवण बाधिता",
      acc_d_desc: "ध्वनि पर कोई निर्भरता नहीं। बड़े अक्षरों में निर्देश, चरण 1 से 4 की दृश्य प्रगति पट्टी, सांकेतिक चिह्न मार्गदर्शिका और चयन पर दृश्य रंग-संकेत।",
      acc_e_title: "E. संज्ञानात्मक / बौद्धिक दिव्यांगता / ऑटिज़्म",
      acc_e_desc: "शांत नीले-हरे रंग की थीम, सरल छोटे वाक्य, एक समय में केवल एक बड़ा उम्मीदवार कार्ड, 'सुनें' बटन और 'मदद चाहिए? अधिकारी को बुलाएँ' बटन।",
      acc_f_title: "F. वाक् बाधिता",
      acc_f_desc: "किसी भी चरण में बोलने की आवश्यकता नहीं। केवल बड़े चिह्न, स्पष्ट पाठ और आसान टैप या कीबोर्ड से मतदान।",
      acc_g_title: "G. बहु-दिव्यांगता",
      acc_g_desc: "एक से अधिक श्रेणियाँ होने पर सभी संबंधित सुविधाएँ स्वतः जुड़ जाती हैं — जैसे स्वचालित ऑडियो के साथ बड़े और चौड़े बटन।",

      faqs_title: "सामान्य प्रश्न (FAQs)",
      faqs_sub: "UDID सत्यापन, मत गोपनीयता, सुलभता मोड और आधिकारिक सहायता के बारे में स्पष्ट उत्तर।",
      faq1_q: "1. UDID क्या है और यह मुझे कहाँ मिलेगा?",
      faq1_a: "UDID का अर्थ विशिष्ट दिव्यांगता पहचान पत्र है, जो दिव्यांग भारतीय नागरिकों को जारी 18-अक्षरों की राष्ट्रीय पहचान संख्या है। यह आपके आधिकारिक UDID कार्ड के सामने छपी होती है।",
      faq2_q: "2. वोटिंग हेल्पर का उपयोग कौन कर सकता है?",
      faq2_a: "मतदाता सूची में पंजीकृत कोई भी भारतीय नागरिक जिसके पास मान्य एवं पात्र 18-अक्षरों का UDID है, इस पोर्टल का उपयोग कर सकता है।",
      faq3_q: "3. क्या मुझे सुलभता सेटिंग्स खुद चालू करनी होंगी?",
      faq3_a: "नहीं। आपका UDID सत्यापित होते ही वेबसाइट स्वतः आपकी श्रेणी पहचानकर कंट्रास्ट, आवाज़, बटन आकार या सरल दृश्य सेट कर देती है।",
      faq4_q: "4. क्या मेरा वोट पूरी तरह गोपनीय है?",
      faq4_a: "हाँ। आपकी UDID केवल पात्रता जांचने के लिए उपयोग होती है। आपका मत बिना किसी पहचान के दर्ज होता है और रसीद संख्या आपके वोट से कभी जुड़ी नहीं होती।",
      faq5_q: "5. अगर मैं अपना UDID भूल जाऊँ तो क्या करूँ?",
      faq5_a: "आप मतदान सहायता केंद्र से या टोल-फ्री राष्ट्रीय मतदाता हेल्पलाइन 1950 पर कॉल करके अपनी UDID प्राप्त कर सकते हैं।",
      faq6_q: "6. क्या आवश्यकता होने पर मुझे मानवीय सहायता मिल सकती है?",
      faq6_a: "हाँ। आपकी गोपनीयता की रक्षा करते हुए सहायता के लिए मतदान केंद्रों और हेल्पलाइन 1950 पर प्रशिक्षित अधिकारी उपलब्ध रहते हैं।",
      faq7_q: "7. कौन-सी भाषाएँ उपलब्ध हैं?",
      faq7_a: "प्रत्येक पृष्ठ, उम्मीदवार और दल का नाम, त्रुटि संदेश और ध्वनि मार्गदर्शन अंग्रेजी, हिन्दी और कन्नड़ में उपलब्ध हैं।",
      faq8_q: "8. यदि एक से अधिक दिव्यांगता हो तो क्या होगा?",
      faq8_a: "यदि आपकी UDID में एक से अधिक श्रेणियाँ हैं, तो मतपत्र स्वतः सभी संबंधित सुविधाओं को एक साथ सक्रिय कर देता है।",
      faq9_q: "9. क्या वोट जमा करने से पहले मैं अपना चयन बदल सकता हूँ?",
      faq9_a: "हाँ। उम्मीदवार चुनने के बाद आपको समीक्षा पृष्ठ दिखता है जहाँ से आप 'चयन बदलें' चुन सकते हैं।",
      faq10_q: "10. मतपत्र पर नोटा (NOTA) का क्या अर्थ है?",
      faq10_a: "NOTA का अर्थ 'इनमें से कोई नहीं' है। यदि आप किसी भी सूचीबद्ध उम्मीदवार को वोट नहीं देना चाहते हैं तो यह अंतिम विकल्प चुन सकते हैं।",

      contact_title: "सहायता एवं संपर्क",
      contact_sub: "UDID सहायता, मतदान केंद्र व्यवस्था या आधिकारिक हेल्पलाइन मार्गदर्शन के लिए हमारे सहायता डेस्क से संपर्क करें।",
      contact_helpline_title: "24x7 सुलभ मतदाता हेल्पलाइन",
      contact_phone_label: "टोल-फ्री हेल्पलाइन:",
      contact_phone_val: "1950 (संपूर्ण भारत, सुलभ सहायता डेस्क)",
      contact_hours_label: "सहायता समय:",
      contact_hours_val: "प्रतिदिन सुबह 7:00 – रात 10:00 बजे (मतदान दिवस पर 24 घंटे)",
      contact_email_label: "आधिकारिक सहायता डेस्क:",
      contact_email_val: "accessible-help@votinghelper.gov.in",
      contact_form_title: "सहायता अनुरोध भेजें",
      contact_name_label: "आपका पूरा नाम",
      contact_udid_label: "UDID संख्या (वैकल्पिक, 18 अक्षर)",
      contact_topic_label: "हम आपकी क्या मदद कर सकते हैं?",
      contact_topic_1: "UDID सत्यापन या पात्रता संबंधी प्रश्न",
      contact_topic_2: "सुलभता उपकरण या मतदान केंद्र सहायता",
      contact_topic_3: "भाषा या ध्वनि मार्गदर्शन सुझाव",
      contact_msg_label: "संदेश",
      btn_send_request: "अनुरोध भेजें",
      contact_sent_msg: "धन्यवाद। आपका सहायता अनुरोध हमारे सहायता डेस्क को प्राप्त हो गया है। चुनाव के दिन त्वरित मदद के लिए कृपया 1950 पर कॉल करें।",

      verify_error_heading: "यूडीआईडी सत्यापित करने में असमर्थ",
      err_invalid_format: "कृपया एक मान्य 18-अक्षरों का UDID दर्ज करें (उदाहरण: KA2919880045123401)।",
      err_not_found: "यह UDID सक्रिय मतदाता सूची में नहीं मिला। कृपया सभी 18 अक्षर जाँचकर पुनः प्रयास करें।",
      err_not_eligible: "यह UDID पंजीकृत है, लेकिन वर्तमान में इस आम चुनाव के लिए पात्र नहीं है।",
      err_already_voted: "इस UDID से मतदान पहले ही दर्ज किया जा चुका है। प्रत्येक नागरिक केवल एक बार वोट दे सकता है।",
      err_system: "मतदाता सत्यापन सेवा अस्थायी रूप से अनुपलब्ध है। कृपया मतदान अधिकारी से संपर्क करें।",
      btn_back_verify: "नमूना आईडी देखें",
      verified_kicker: "UDID सफलतापूर्वक सत्यापित",
      ballot_ready_msg: "आपका मतपत्र आपके लिए तैयार कर दिया गया है।",
      label_voter_name: "मतदाता का नाम",
      label_constituency: "निर्वाचन क्षेत्र",
      label_disability_cat: "पहचानी गई सहायता श्रेणी",
      assist_notice_visual: "उच्च-कंट्रास्ट स्क्रीन और स्वचालित ध्वनि मार्गदर्शन अब सक्रिय हैं। आगे बढ़ने के लिए Enter दबाएँ या मतपत्र बटन चुनें।",
      assist_notice_cognitive: "हमने आपके लिए एक शांत और पढ़ने में आसान मतपत्र तैयार किया है। आपको एक समय में एक उम्मीदवार दिखेगा।",
      btn_proceed_ballot: "मतपत्र पर जाएँ",
      ballot_title: "आधिकारिक आम चुनाव मतपत्र",
      ballot_subtitle: "नीचे से एक विकल्प चुनें। आपका चयन पूरी तरह गोपनीय रहता है।",
      keyboard_guide_visual: "कीबोर्ड नियंत्रण: चुनने के लिए 1 से 6 दबाएँ, समीक्षा के लिए Enter, सूची दोहराने के लिए R, आवाज रोकने/चलाने के लिए Space, वापस जाने के लिए B दबाएँ।",
      btn_repeat_audio: "मतपत्र ऑडियो दोहराएँ (R)",
      hearing_ballot_hint: "दृश्य सूचना: नीचे किसी उम्मीदवार कार्ड को चुनें, फिर नीचे चयन की समीक्षा करें बटन दबाएँ।",
      btn_need_help_official: "मदद चाहिए? अधिकारी को बुलाएँ",
      official_help_text: "मतदान अधिकारी आपकी गोपनीय रूप से सहायता कर सकते हैं, या टोल-फ्री हेल्पलाइन 1950 पर कॉल करें।",
      btn_listen: "सुनें",
      btn_choose_this: "इस उम्मीदवार को चुनें",
      btn_prev_candidate: "पिछला उम्मीदवार देखें",
      btn_next_candidate: "अगला उम्मीदवार देखें",
      btn_go_back: "वापस जाएँ",
      btn_review_choice: "चयनित विकल्प की समीक्षा करें",
      review_heading: "अपने चयन की समीक्षा करें",
      you_selected_prefix: "आपने चुना है:",
      btn_confirm_vote: "मत की पुष्टि करें",
      btn_change_choice: "चयन बदलें",
      thankyou_headline: "मतदान करने के लिए धन्यवाद। हर वोट मायने रखता है।",
      receipt_label: "पुष्टि रसीद संख्या",
      receipt_secrecy: "आपकी गोपनीयता के लिए, यह रसीद संख्या यादृच्छिक रूप से बनाई गई है और आपके उम्मीदवार चयन से कभी जुड़ी नहीं होती है।",
      btn_back_home: "होम पेज पर लौटें",
      hearing_step_banner: "दृश्य चरण मार्गदर्शिका — चरण",
      stepper_1: "1. आईडी सत्यापित करें",
      stepper_2: "2. मतपत्र तैयार",
      stepper_3: "3. उम्मीदवार चुनें",
      stepper_4: "4. पुष्टि व रसीद"
    },
    kn: {
      skip_to_content: "ಮುಖ್ಯ ವಿಷಯಕ್ಕೆ ಹೋಗಿ",
      site_header_title: "ವೋಟಿಂಗ್ ಹೆಲ್ಪರ್ – ಪ್ರತಿಯೊಬ್ಬ ಭಾರತೀಯ ನಾಗರಿಕರಿಗೂ ಸುಲಭ ಮತದಾನ",
      nav_home: "ಮುಖಪುಟ",
      nav_how: "ಇದು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ",
      nav_vote: "ಈಗ ಮತ ಚಲಾಯಿಸಿ",
      nav_access: "ಸೌಲಭ್ಯ ವೈಶಿಷ್ಟ್ಯಗಳು",
      nav_faqs: "ಪ್ರಶ್ನೋತ್ತರಗಳು",
      nav_contact: "ಸಹಾಯ ಮತ್ತು ಸಂಪರ್ಕ",
      a11y_tools: "ಸೌಲಭ್ಯ ಸಾಧನಗಳು:",
      btn_contrast: "ಹೆಚ್ಚಿನ ಕಾಂಟ್ರಾಸ್ಟ್",
      btn_read_aloud: "ಗಟ್ಟಿಯಾಗಿ ಓದಿ",
      btn_stop_reading: "ಓದುವುದನ್ನು ನಿಲ್ಲಿಸಿ",
      footer_motto: "ಪ್ರತಿಯೊಬ್ಬ ನಾಗರಿಕ. ಪ್ರತಿ ಮತ. ಪ್ರತಿ ಬಾರಿ.",
      footer_helpline: "ರಾಷ್ಟ್ರೀಯ ಮತದಾರರ ಸಹಾಯವಾಣಿ: 1950 (ಟೋಲ್-ಫ್ರೀ)",
      footer_fictional: "ತೋರಿಸಲಾದ ಎಲ್ಲಾ ಅಭ್ಯರ್ಥಿಗಳು ಮತ್ತು ಪಕ್ಷಗಳು ಕಾಲ್ಪನಿಕವಾಗಿವೆ.",

      hero_kicker: "ಸಾರ್ವತ್ರಿಕ ಚುನಾವಣೆ ಸುಲಭ ಮತದಾನ ಪೋರ್ಟಲ್",
      hero_headline: "ಪ್ರತಿ ಮತವೂ ಮಹತ್ವದ್ದಾಗಿದೆ",
      hero_subtitle: "ನಿಮ್ಮ ಧ್ವನಿ. ನಿಮ್ಮ ಹಕ್ಕು. ನಿಮ್ಮ ಸ್ವಾತಂತ್ರ್ಯ.",
      hero_desc: "ಅಂಗವೈಕಲ್ಯ ಹೊಂದಿರುವ ಭಾರತೀಯ ನಾಗರಿಕರಿಗಾಗಿ ನಿರ್ಮಿಸಲಾದ ಅಡೆತಡೆಯಿಲ್ಲದ ಮತದಾನ ಸೇವೆ. ನಿಮ್ಮ 18-ಅಕ್ಷರಗಳ ವಿಶಿಷ್ಟ ಅಂಗವೈಕಲ್ಯ ಗುರುತಿನ ಚೀಟಿ (UDID) ನಮೂದಿಸಿ, ನಿಮ್ಮ ಮತಪತ್ರ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಸಿದ್ಧವಾಗುತ್ತದೆ.",
      hero_cta_vote: "ಈಗ ಮತ ಚಲಾಯಿಸಿ",
      hero_cta_how: "ಇದು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ",
      hero_photo_caption: "ಸುಲಭ ಮತಗಟ್ಟೆಯಲ್ಲಿ ನಾಗರಿಕರಿಗೆ ಸಹಾಯ ಮಾಡುತ್ತಿರುವ ಚುನಾವಣಾ ಅಧಿಕಾರಿಗಳು",

      home_values_title: "ಎಲ್ಲರನ್ನೂ ಒಳಗೊಳ್ಳುವ ಪ್ರಜಾಪ್ರಭುತ್ವ",
      home_values_sub: "ಪ್ರತಿಯೊಬ್ಬ ಮತದಾರರ ಗೌರವ, ಗೌಪ್ಯತೆ ಮತ್ತು ಸ್ವತಂತ್ರ ಭಾಗವಹಿಸುವಿಕೆಗಾಗಿ ವಿನ್ಯಾಸಗೊಳಿಸಲಾಗಿದೆ.",
      card1_title: "ಪ್ರತಿ ಮತವೂ ಮಹತ್ವದ್ದಾಗಿದೆ",
      card1_desc: "ದೃಷ್ಟಿ, ಶ್ರವಣ, ಚಲನಶೀಲ, ಮಾತು ಅಥವಾ ಬೌದ್ಧಿಕ ಅಗತ್ಯಗಳನ್ನು ಲೆಕ್ಕಿಸದೆ ಭಾರತದ ಸಾರ್ವತ್ರಿಕ ಚುನಾವಣೆಗಳಲ್ಲಿ ಸಮಾನ ಭಾಗವಹಿಸುವಿಕೆ.",
      card2_title: "ಯಾವ ಮತದಾರರೂ ಹಿಂದೆ ಉಳಿಯಬಾರದು",
      card2_desc: "ಮಾನ್ಯವಾದ UDID ಹೊಂದಿರುವ ಪ್ರತಿಯೊಬ್ಬ ನೋಂದಾಯಿತ ಮತದಾರರಿಗೆ ಅವರ ಅಗತ್ಯಕ್ಕೆ ತಕ್ಕ ಸ್ವಯಂಚಾಲಿತ ಸಹಾಯ ಸಿಗುತ್ತದೆ.",
      card3_title: "ಸ್ವತಂತ್ರವಾಗಿ ಮತ್ತು ಗೌಪ್ಯವಾಗಿ ಮತ ಚಲಾಯಿಸಿ",
      card3_desc: "ಧ್ವನಿ ಮಾರ್ಗದರ್ಶನ, ದೊಡ್ಡ ಬಟನ್‌ಗಳು ಅಥವಾ ಶಾಂತ ಪರದೆಯ ಮೂಲಕ ನಿಮ್ಮ ಆಯ್ಕೆಯನ್ನು ಗೌಪ್ಯವಾಗಿಟ್ಟು ಸ್ವತಃ ಮತ ಚಲಾಯಿಸಿ.",
      card4_title: "ಪ್ರಜಾಪ್ರಭುತ್ವ ಎಲ್ಲರಿಗೂ ಸೇರಿದೆ",
      card4_desc: "ಇಂಗ್ಲಿಷ್, ಹಿಂದಿ ಮತ್ತು ಕನ್ನಡದಲ್ಲಿ ಸಂಪೂರ್ಣ ಕೀಬೋರ್ಡ್ ಮತ್ತು ಸ್ವಿಚ್ ಬೆಂಬಲದೊಂದಿಗೆ ಲಭ್ಯವಿದೆ.",

      home_steps_title: "ನಾಲ್ಕು ಸರಳ ಹಂತಗಳಲ್ಲಿ ಮತದಾನ",
      home_steps_sub: "ಗುರುತಿನ ಪರಿಶೀಲನೆಯಿಂದ ಗೌಪ್ಯ ರಸೀದಿಯವರೆಗೆ ಎರಡು ನಿಮಿಷಗಳಲ್ಲಿ.",
      step1_title: "1. ನಿಮ್ಮ UDID ನಮೂದಿಸಿ",
      step1_desc: "ನೋಂದಣಿ ಮತ್ತು ಅರ್ಹತೆಯನ್ನು ಖಚಿತಪಡಿಸಲು ನಿಮ್ಮ 18-ಅಕ್ಷರಗಳ UDID ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.",
      step2_title: "2. ಸ್ವಯಂಚಾಲಿತ ಸಿದ್ಧತೆ",
      step2_desc: "ನಿಮ್ಮ ಮತಪತ್ರವು ಧ್ವನಿ, ಕಾಂಟ್ರಾಸ್ಟ್, ಬಟನ್ ಅಂತರ ಅಥವಾ ಸರಳ ಪರದೆಯನ್ನು ತಾನೇ ಸಿದ್ಧಪಡಿಸುತ್ತದೆ.",
      step3_title: "3. ನಿಮ್ಮ ಆಯ್ಕೆ ಮಾಡಿ",
      step3_desc: "ಕೀಬೋರ್ಡ್, ಟಚ್, ಸ್ವಿಚ್ ಅಥವಾ ಮೌಸ್ ಬಳಸಿ ಅಭ್ಯರ್ಥಿಗಳು ಅಥವಾ ನೋಟಾ (NOTA) ಆಯ್ಕೆಮಾಡಿ.",
      step4_title: "4. ಪರಿಶೀಲಿಸಿ ಮತ್ತು ದೃಢೀಕರಿಸಿ",
      step4_desc: "ನಿಮ್ಮ ಆಯ್ಕೆಯನ್ನು ಪರಿಶೀಲಿಸಿ, ಮತವನ್ನು ದೃಢೀಕರಿಸಿ ಮತ್ತು ಗೌಪ್ಯ ದೃಢೀಕರಣ ರಸೀದಿಯನ್ನು ಪಡೆಯಿರಿ.",

      rights_title: "ಭಾರತೀಯ ಮತದಾರರಾಗಿ ನಿಮ್ಮ ಹಕ್ಕುಗಳನ್ನು ತಿಳಿಯಿರಿ",
      rights_sub: "ಭಾರತೀಯ ಚುನಾವಣಾ ಕಾನೂನು ಮತ್ತು ಅಂಗವಿಕಲ ವ್ಯಕ್ತಿಗಳ ಹಕ್ಕುಗಳ ಕಾಯ್ದೆಯಡಿ ಪ್ರತಿಯೊಬ್ಬ ಅರ್ಹ ನಾಗರಿಕರಿಗೆ ಸುಲಭ ಮತದಾನದ ಹಕ್ಕಿದೆ.",
      right1_title: "ಸುಲಭ ಮತದಾನದ ಹಕ್ಕು",
      right1_desc: "ಸಾಲಿನಲ್ಲಿ ನಿಲ್ಲದೆ ಆದ್ಯತೆಯ ಪ್ರವೇಶ, ರ‍್ಯಾಂಪ್‌ಗಳು, ಸ್ಪರ್ಶ ಮಾರ್ಗದರ್ಶಿ ಮತ್ತು ಸುಲಭ ಮತದಾನ ಸಾಧನಗಳನ್ನು ಪಡೆಯುವ ಹಕ್ಕು ನಿಮಗಿದೆ.",
      right2_title: "ಗೌಪ್ಯ ಮತದಾನದ ಹಕ್ಕು",
      right2_desc: "ಯಾವುದೇ ಅಧಿಕಾರಿ, ಸಹಾಯಕ ಅಥವಾ ವ್ಯವಸ್ಥೆಯು ನಿಮ್ಮ ಗುರುತು ಅಥವಾ ರಸೀದಿಯನ್ನು ನೀವು ಆರಿಸಿದ ಅಭ್ಯರ್ಥಿಗೆ ಲಿಂಕ್ ಮಾಡುವಂತಿಲ್ಲ.",
      right3_title: "ಸಹಾಯಕ ತಂತ್ರಜ್ಞಾನದ ಹಕ್ಕು",
      right3_desc: "ನೀವು ಸಹಾಯಕ ಸಾಧನಗಳ ಮೂಲಕ ಸ್ವತಂತ್ರವಾಗಿ ಮತ ಚಲಾಯಿಸಬಹುದು ಅಥವಾ ಅಗತ್ಯವಿದ್ದರೆ ತರಬೇತಿ ಪಡೆದ ಸಿಬ್ಬಂದಿಯ ನೆರವು ಪಡೆಯಬಹುದು.",
      right4_title: "ಬಹುಭಾಷಾ ಸ್ಪಷ್ಟತೆಯ ಹಕ್ಕು",
      right4_desc: "ಎಲ್ಲಾ ಅಭ್ಯರ್ಥಿ ವಿವರಗಳು, ಚಿಹ್ನೆಗಳು ಮತ್ತು ಸೂಚನೆಗಳು ನಿಮ್ಮ ಆಯ್ಕೆಯ ಭಾಷೆಯಲ್ಲಿ ಸ್ಪಷ್ಟವಾಗಿರಬೇಕು.",

      how_page_title: "ಸುಲಭ ಮತದಾನ ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ",
      how_page_sub: "UDID ಪರಿಶೀಲನೆಯಿಂದ ನಿಮ್ಮ ಗೌಪ್ಯ ಮತದಾನ ರಸೀದಿಯವರೆಗೆ ನಾಲ್ಕು ಹಂತಗಳ ಮಾರ್ಗದರ್ಶಿ.",
      how_detail1_title: "ಹಂತ 1: ನಿಮ್ಮ 18-ಅಕ್ಷರಗಳ UDID ಪರಿಶೀಲಿಸಿ",
      how_detail1_desc: "ಈಗ ಮತ ಚಲಾಯಿಸಿ ಪುಟದಲ್ಲಿ ನಿಮ್ಮ ಅಧಿಕೃತ UDID ನಮೂದಿಸಿ. ನಿಮ್ಮ ಗುರುತಿನ ಚೀಟಿ ಸಕ್ರಿಯವಾಗಿದೆಯೇ, ಅರ್ಹವಾಗಿದೆಯೇ ಮತ್ತು ಈಗಾಗಲೇ ಮತ ಚಲಾಯಿಸಿಲ್ಲವೇ ಎಂಬುದನ್ನು ನಮ್ಮ ವ್ಯವಸ್ಥೆ ಪರಿಶೀಲಿಸುತ್ತದೆ.",
      how_detail2_title: "ಹಂತ 2: ತಕ್ಷಣದ ಮತಪತ್ರ ಹೊಂದಾಣಿಕೆ",
      how_detail2_desc: "ನೀವು ಯಾವುದೇ ಕಷ್ಟಕರ ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಹುಡುಕಬೇಕಾಗಿಲ್ಲ. ಪರಿಶೀಲನೆಯಾದ ತಕ್ಷಣ ನಿಮ್ಮ ವರ್ಗಕ್ಕೆ ತಕ್ಕ ದೃಶ್ಯ, ಧ್ವನಿ ಅಥವಾ ದೊಡ್ಡ ಬಟನ್ ವ್ಯವಸ್ಥೆ ತಾನೇ ಚಾಲನೆಗೊಳ್ಳುತ್ತದೆ.",
      how_detail3_title: "ಹಂತ 3: ಗೌಪ್ಯ ಅಭ್ಯರ್ಥಿ ಆಯ್ಕೆ",
      how_detail3_desc: "ಐದು ಅಭ್ಯರ್ಥಿಗಳು ಮತ್ತು ನೋಟಾ (NOTA) ಆಯ್ಕೆಯನ್ನು ಪರಿಶೀಲಿಸಿ. ಪ್ರತಿಯೊಂದು ಕಾರ್ಡ್‌ನಲ್ಲಿ ಭಾವಚಿತ್ರ, ಪಕ್ಷದ ಹೆಸರು ಮತ್ತು ಅಧಿಕೃತ ಚಿಹ್ನೆ ಸ್ಪಷ್ಟವಾಗಿರುತ್ತದೆ.",
      how_detail4_title: "ಹಂತ 4: ಎರಡು-ಹಂತದ ಪರಿಶೀಲನೆ ಮತ್ತು ರಸೀದಿ",
      how_detail4_desc: "ಮತ ದಾಖಲಾಗುವ ಮೊದಲು ಪರಿಶೀಲನಾ ಪುಟ ಕಾಣಿಸುತ್ತದೆ. ದೃಢೀಕರಿಸಿದ ನಂತರ ನಿಮ್ಮ ಮತಕ್ಕೆ ಲಿಂಕ್ ಆಗದ ಯಾದೃಚ್ಛಿಕ ರಸೀದಿ ಸಂಖ್ಯೆ ಸಿಗುತ್ತದೆ.",

      verify_title: "ಮತದಾರರ ಪರಿಶೀಲನೆ",
      verify_intro: "ನಿಮ್ಮ ಅರ್ಹತೆಯನ್ನು ಪರಿಶೀಲಿಸಲು ಮತ್ತು ನಿಮ್ಮ ಸುಲಭ ಮತಪತ್ರವನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಸಿದ್ಧಪಡಿಸಲು 18-ಅಕ್ಷರಗಳ UDID ನಮೂದಿಸಿ.",
      udid_input_label: "18-ಅಕ್ಷರಗಳ ವಿಶಿಷ್ಟ ಅಂಗವೈಕಲ್ಯ ಗುರುತಿನ ಚೀಟಿ (UDID) ನಮೂದಿಸಿ",
      udid_format_hint: "ಸ್ವರೂಪ: 2 ರಾಜ್ಯ ಅಕ್ಷರಗಳು + 16 ಅಂಕೆಗಳು (ಒಟ್ಟು 18 ಅಕ್ಷರಗಳು, ಖಾಲಿ ಜಾಗವಿಲ್ಲದೆ). ಉದಾಹರಣೆ: KA2919880045123401",
      btn_verify_udid: "UDID ಪರಿಶೀಲಿಸಿ ಮುಂದುವರಿಸಿ",
      sample_ids_title: "ಮಾದರಿ UDID ಪ್ರಯತ್ನಿಸಿ",
      sample_ids_desc: "ಮತಪತ್ರವು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಹೇಗೆ ಹೊಂದಿಕೊಳ್ಳುತ್ತದೆ ಎಂಬುದನ್ನು ನೋಡಲು ಕೆಳಗಿನ ಯಾವುದೇ ಮಾದರಿ ಐಡಿಯನ್ನು ಆರಿಸಿ.",
      btn_use_sample: "ಐಡಿ ಬಳಸಿ",
      sample_cat_visual: "ದೃಷ್ಟಿ ದೋಷ / ಅಂಧತ್ವ (ಆರವ್ ಶರ್ಮಾ)",
      sample_cat_lowvision: "ಕಡಿಮೆ ದೃಷ್ಟಿ (ಕವಿತಾ ದೇಶಮುಖ್)",
      sample_cat_locomotor: "ಚಲನಶೀಲ ಅಂಗವೈಕಲ್ಯ (ಸುರೇಶ್ ವರ್ಮಾ)",
      sample_cat_hearing: "ಶ್ರವಣ ದೋಷ (ದಿವ್ಯಾ ಸುಬ್ರಮಣಿಯನ್)",
      sample_cat_cognitive: "ಬೌದ್ಧಿಕ / ಅರಿವಿನ ಅಂಗವೈಕಲ್ಯ (ರೋಹನ್ ಮೆನನ್)",
      sample_cat_speech: "ಮಾತು ದೋಷ (ನೇಹಾ ತಿವಾರಿ)",
      sample_cat_multiple: "ಬಹು ಅಂಗವೈಕಲ್ಯ: ದೃಷ್ಟಿ + ಚಲನಶೀಲ (ಪ್ರಕಾಶ್ ಪಟೇಲ್)",
      sample_cat_ineligible: "ಅರ್ಹವಲ್ಲದ ಮಾದರಿ (ಅರ್ಜುನ್ ಸೇನ್)",
      sample_cat_voted: "ಈಗಾಗಲೇ ಮತ ಚಲಾಯಿಸಿದ ಮಾದರಿ (ಸುನೀತಾ ರಾಥೋಡ್)",

      acc_page_title: "ಸ್ವಯಂಚಾಲಿತ ಸೌಲಭ್ಯ ವೈಶಿಷ್ಟ್ಯಗಳು",
      acc_page_sub: "ನಿಮ್ಮ UDID ವರ್ಗಕ್ಕೆ ಅನುಗುಣವಾಗಿ ಪ್ರತಿಯೊಂದು ಮತಪತ್ರವೂ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಹೊಂದಿಕೊಳ್ಳುತ್ತದೆ.",
      acc_a_title: "A. ದೃಷ್ಟಿ ದೋಷ ಮತ್ತು ಅಂಧತ್ವ",
      acc_a_desc: "ಮತಪತ್ರ ತೆರೆದ ತಕ್ಷಣ ಸ್ವಾಗತ ಸಂದೇಶ, ಎಲ್ಲಾ ಅಭ್ಯರ್ಥಿಗಳು, ಪಕ್ಷಗಳು ಮತ್ತು ನೋಟಾ ಆಯ್ಕೆಯನ್ನು ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಗಟ್ಟಿಯಾಗಿ ಓದುತ್ತದೆ. ಸಂಪೂರ್ಣ ಕೀಬೋರ್ಡ್ ನಿಯಂತ್ರಣ (1–6 ಆಯ್ಕೆ, Enter ದೃಢೀಕರಣ, R ಪುನರಾವರ್ತನೆ, B ಹಿಂದಕ್ಕೆ, Space ವಿರಾಮ) ಮತ್ತು ಕಪ್ಪು-ಹಳದಿ ಕಾಂಟ್ರಾಸ್ಟ್.",
      acc_b_title: "B. ಕಡಿಮೆ ದೃಷ್ಟಿ",
      acc_b_desc: "ಹೆಚ್ಚು ದೊಡ್ಡ ದಪ್ಪ ಅಕ್ಷರಗಳು, ದೊಡ್ಡ ಅಭ್ಯರ್ಥಿ ಭಾವಚಿತ್ರಗಳು ಮತ್ತು ಚಿಹ್ನೆಗಳು, ಹೆಚ್ಚಿನ ಕಾಂಟ್ರಾಸ್ಟ್ ಥೀಮ್ ಮತ್ತು ಧ್ವನಿ ಮಾರ್ಗದರ್ಶನ.",
      acc_c_title: "C. ಚಲನಶೀಲ ಅಂಗವೈಕಲ್ಯ",
      acc_c_desc: "ಆಕಸ್ಮಿಕ ಸ್ಪರ್ಶ ತಪ್ಪಿಸಲು ಅತಿ ದೊಡ್ಡ ಬಟನ್‌ಗಳು ಮತ್ತು ವಿಶಾಲ ಅಂತರ, ಸರಳ ಎರಡು-ಹಂತದ ದೃಢೀಕರಣ, Tab ಮತ್ತು Enter ನ್ಯಾವಿಗೇಷನ್ ಮತ್ತು ಕೇಳಿ ಬಟನ್.",
      acc_d_title: "D. ಶ್ರವಣ ದೋಷ",
      acc_d_desc: "ಧ್ವನಿಯ ಮೇಲೆ ಯಾವುದೇ ಅವಲಂಬನೆಯಿಲ್ಲ. ದೊಡ್ಡ ಪರದೆಯ ಸೂಚನೆಗಳು, ಹಂತ 1 ರಿಂದ 4 ರ ದೃಶ್ಯ ಪ್ರಗತಿ ಪಟ್ಟಿ, ಸಂಕೇತ ಭಾಷಾ ಚಿಹ್ನೆಗಳು ಮತ್ತು ದೃಶ್ಯ ಬಣ್ಣದ ಎಚ್ಚರಿಕೆಗಳು.",
      acc_e_title: "E. ಬೌದ್ಧಿಕ / ಅರಿವಿನ ಅಂಗವೈಕಲ್ಯ / ಆಟಿಸಂ",
      acc_e_desc: "ಶಾಂತವಾದ ನೀಲಿ ಮತ್ತು ಹಸಿರು ಬಣ್ಣದ ಪರದೆ, ಸರಳ ಸಣ್ಣ ವಾಕ್ಯಗಳು, ಒಂದು ಸಮಯದಲ್ಲಿ ಒಬ್ಬ ಅಭ್ಯರ್ಥಿ ಕಾರ್ಡ್, ಕೇಳಿ ಬಟನ್ ಮತ್ತು ಅಧಿಕಾರಿಯನ್ನು ಕರೆಯುವ ಬಟನ್.",
      acc_f_title: "F. ಮಾತು ದೋಷ",
      acc_f_desc: "ಯಾವುದೇ ಹಂತದಲ್ಲೂ ಮಾತನಾಡುವ ಅಗತ್ಯವಿಲ್ಲ. ಸ್ಪಷ್ಟ ಚಿಹ್ನೆಗಳು ಮತ್ತು ದೊಡ್ಡ ಬಟನ್‌ಗಳ ಮೂಲಕ ಸಂಪೂರ್ಣ ಮತದಾನ.",
      acc_g_title: "G. ಬಹು ಅಂಗವೈಕಲ್ಯ",
      acc_g_desc: "ಒಂದಕ್ಕಿಂತ ಹೆಚ್ಚು ಅಂಗವೈಕಲ್ಯಗಳಿದ್ದರೆ ಎಲ್ಲಾ ಸಂಬಂಧಿತ ಸೌಲಭ್ಯಗಳನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಸಂಯೋಜಿಸುತ್ತದೆ.",

      faqs_title: "ಪದೇ ಪದೇ ಕೇಳಲಾಗುವ ಪ್ರಶ್ನೆಗಳು (FAQs)",
      faqs_sub: "UDID ಪರಿಶೀಲನೆ, ಮತದ ಗೌಪ್ಯತೆ, ಸೌಲಭ್ಯ ವಿಧಾನಗಳು ಮತ್ತು ಅಧಿಕೃತ ಸಹಾಯದ ಕುರಿತು ಸ್ಪಷ್ಟ ಉತ್ತರಗಳು.",
      faq1_q: "1. UDID ಎಂದರೇನು ಮತ್ತು ಅದು ಎಲ್ಲಿ ಸಿಗುತ್ತದೆ?",
      faq1_a: "UDID ಎಂದರೆ ವಿಶಿಷ್ಟ ಅಂಗವೈಕಲ್ಯ ಗುರುತಿನ ಚೀಟಿ. ಇದು ಭಾರತದ ಅಂಗವಿಕಲ ನಾಗರಿಕರಿಗೆ ನೀಡಲಾಗುವ 18-ಅಕ್ಷರಗಳ ರಾಷ್ಟ್ರೀಯ ಗುರುತಿನ ಸಂಖ್ಯೆಯಾಗಿದ್ದು, ನಿಮ್ಮ ಅಧಿಕೃತ UDID ಕಾರ್ಡ್‌ನ ಮುಂಭಾಗದಲ್ಲಿ ಮುದ್ರಿತವಾಗಿರುತ್ತದೆ.",
      faq2_q: "2. ವೋಟಿಂಗ್ ಹೆಲ್ಪರ್ ಅನ್ನು ಯಾರು ಬಳಸಬಹುದು?",
      faq2_a: "ಮತದಾರರ ಪಟ್ಟಿಯಲ್ಲಿ ನೋಂದಾಯಿತವಾಗಿರುವ ಮತ್ತು ಮಾನ್ಯವಾದ 18-ಅಕ್ಷರಗಳ UDID ಹೊಂದಿರುವ ಪ್ರತಿಯೊಬ್ಬ ಅರ್ಹ ಭಾರತೀಯ ನಾಗರಿಕರೂ ಇದನ್ನು ಬಳಸಬಹುದು.",
      faq3_q: "3. ಸೌಲಭ್ಯ ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ನಾನೇ ಆನ್ ಮಾಡಬೇಕೇ?",
      faq3_a: "ಇಲ್ಲ. ನಿಮ್ಮ UDID ಪರಿಶೀಲನೆಯಾದ ತಕ್ಷಣ ವೆಬ್‌ಸೈಟ್ ನಿಮ್ಮ ವರ್ಗವನ್ನು ಗುರುತಿಸಿ ಕಾಂಟ್ರಾಸ್ಟ್, ಧ್ವನಿ ಅಥವಾ ದೊಡ್ಡ ಬಟನ್‌ಗಳನ್ನು ತಾನೇ ಸಕ್ರಿಯಗೊಳಿಸುತ್ತದೆ.",
      faq4_q: "4. ನನ್ನ ಮತ ಸಂಪೂರ್ಣವಾಗಿ ಗೌಪ್ಯವಾಗಿರುತ್ತದೆಯೇ?",
      faq4_a: "ಹೌದು. ನಿಮ್ಮ UDID ಅನ್ನು ಅರ್ಹತೆ ಪರಿಶೀಲಿಸಲು ಮಾತ್ರ ಬಳಸಲಾಗುತ್ತದೆ. ನಿಮ್ಮ ಮತವನ್ನು ಅನಾಮಧೇಯವಾಗಿ ದಾಖಲಿಸಲಾಗುತ್ತದೆ ಮತ್ತು ರಸೀದಿ ಸಂಖ್ಯೆ ನಿಮ್ಮ ಆಯ್ಕೆಗೆ ಎಂದಿಗೂ ಲಿಂಕ್ ಆಗುವುದಿಲ್ಲ.",
      faq5_q: "5. ನಾನು ನನ್ನ UDID ಮರೆತರೆ ಏನು ಮಾಡಬೇಕು?",
      faq5_a: "ನಿಮ್ಮ ಸ್ಥಳೀಯ ಮತದಾನ ಸಹಾಯ ಕೇಂದ್ರದಲ್ಲಿ ಅಥವಾ ಟೋಲ್-ಫ್ರೀ ರಾಷ್ಟ್ರೀಯ ಮತದಾರರ ಸಹಾಯವಾಣಿ 1950 ಗೆ ಕರೆ ಮಾಡಿ ನಿಮ್ಮ UDID ಪಡೆಯಬಹುದು.",
      faq6_q: "6. ನನಗೆ ಅಗತ್ಯವಿದ್ದರೆ ಸಿಬ್ಬಂದಿಯ ಸಹಾಯ ಸಿಗುತ್ತದೆಯೇ?",
      faq6_a: "ಹೌದು. ನಿಮ್ಮ ಮತದ ಗೌಪ್ಯತೆಯನ್ನು ಕಾಪಾಡುತ್ತಾ ನೆರವು ನೀಡಲು ತರಬೇತಿ ಪಡೆದ ಅಧಿಕಾರಿಗಳು ಮತ್ತು ಸಹಾಯವಾಣಿ 1950 ಲಭ್ಯವಿರುತ್ತದೆ.",
      faq7_q: "7. ಯಾವ ಭಾಷೆಗಳು ಲಭ್ಯವಿವೆ?",
      faq7_a: "ಪ್ರತಿಯೊಂದು ಪುಟ, ಅಭ್ಯರ್ಥಿ ಮತ್ತು ಪಕ್ಷದ ಹೆಸರು, ದೋಷ ಸಂದೇಶ ಮತ್ತು ಧ್ವನಿ ಮಾರ್ಗದರ್ಶನ ಇಂಗ್ಲಿಷ್, ಹಿಂದಿ ಮತ್ತು ಕನ್ನಡದಲ್ಲಿ ಲಭ್ಯವಿದೆ.",
      faq8_q: "8. ಒಂದಕ್ಕಿಂತ ಹೆಚ್ಚು ಅಂಗವೈಕಲ್ಯಗಳಿದ್ದರೆ ಏನಾಗುತ್ತದೆ?",
      faq8_a: "ನಿಮ್ಮ UDID ಯಲ್ಲಿ ಬಹು ಅಂಗವೈಕಲ್ಯಗಳಿದ್ದರೆ, ಮತಪತ್ರವು ಎಲ್ಲಾ ಅಗತ್ಯ ಸೌಲಭ್ಯಗಳನ್ನು ಒಟ್ಟಿಗೆ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಚಾಲನೆಗೊಳಿಸುತ್ತದೆ.",
      faq9_q: "9. ಮತವನ್ನು ದೃಢೀಕರಿಸುವ ಮೊದಲು ಆಯ್ಕೆಯನ್ನು ಬದಲಾಯಿಸಬಹುದೇ?",
      faq9_a: "ಹೌದು. ಅಭ್ಯರ್ಥಿಯನ್ನು ಆರಿಸಿದ ನಂತರ ಬರುವ ಪರಿಶೀಲನಾ ಪುಟದಲ್ಲಿ 'ಆಯ್ಕೆಯನ್ನು ಬದಲಾಯಿಸಿ' ಬಟನ್ ಮೂಲಕ ಬದಲಾಯಿಸಬಹುದು.",
      faq10_q: "10. ಮತಪತ್ರದಲ್ಲಿ ನೋಟಾ (NOTA) ಎಂದರೇನು?",
      faq10_a: "NOTA ಎಂದರೆ 'ಮೇಲಿನ ಯಾರೂ ಅಲ್ಲ'. ಪಟ್ಟಿ ಮಾಡಲಾದ ಯಾವುದೇ ಅಭ್ಯರ್ಥಿಗೆ ಮತ ಹಾಕಲು ಇಷ್ಟವಿಲ್ಲದಿದ್ದರೆ ಈ ಕೊನೆಯ ಆಯ್ಕೆಯನ್ನು ಆರಿಸಬಹುದು.",

      contact_title: "ಸಹಾಯ ಮತ್ತು ಸಂಪರ್ಕ",
      contact_sub: "UDID ನೆರವು, ಮತಗಟ್ಟೆ ವ್ಯವಸ್ಥೆ ಅಥವಾ ಅಧಿಕೃತ ಸಹಾಯವಾಣಿ ಮಾರ್ಗದರ್ಶನಕ್ಕಾಗಿ ನಮ್ಮ ಸಹಾಯ ಕೇಂದ್ರವನ್ನು ಸಂಪರ್ಕಿಸಿ.",
      contact_helpline_title: "24x7 ಸುಲಭ ಮತದಾರರ ಸಹಾಯವಾಣಿ",
      contact_phone_label: "ಟೋಲ್-ಫ್ರೀ ಸಹಾಯವಾಣಿ:",
      contact_phone_val: "1950 (ಭಾರತದಾದ್ಯಂತ, ಸುಲಭ ಸಹಾಯ ಕೇಂದ್ರ)",
      contact_hours_label: "ಸಹಾಯದ ಸಮಯ:",
      contact_hours_val: "ಪ್ರತಿದಿನ ಬೆಳಿಗ್ಗೆ 7:00 – ರಾತ್ರಿ 10:00 (ಮತದಾನದ ದಿನ 24 ಗಂಟೆ)",
      contact_email_label: "ಅಧಿಕೃತ ಸಹಾಯ ಇಮೇಲ್:",
      contact_email_val: "accessible-help@votinghelper.gov.in",
      contact_form_title: "ಸಹಾಯ ವಿನಂತಿಯನ್ನು ಕಳುಹಿಸಿ",
      contact_name_label: "ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರು",
      contact_udid_label: "UDID ಸಂಖ್ಯೆ (ಐಚ್ಛಿಕ, 18 ಅಕ್ಷರಗಳು)",
      contact_topic_label: "ನಾವು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?",
      contact_topic_1: "UDID ಪರಿಶೀಲನೆ ಅಥವಾ ಅರ್ಹತೆ ಪ್ರಶ್ನೆ",
      contact_topic_2: "ಸೌಲಭ್ಯ ಸಾಧನಗಳು ಅಥವಾ ಮತಗಟ್ಟೆ ನೆರವು",
      contact_topic_3: "ಭಾಷೆ ಅಥವಾ ಧ್ವನಿ ಮಾರ್ಗದರ್ಶನ ಪ್ರತಿಕ್ರಿಯೆ",
      contact_msg_label: "ಸಂದೇಶ",
      btn_send_request: "ವಿನಂತಿಯನ್ನು ಸಲ್ಲಿಸಿ",
      contact_sent_msg: "ಧನ್ಯವಾದಗಳು. ನಿಮ್ಮ ಸಹಾಯ ವಿನಂತಿಯನ್ನು ನಮ್ಮ ಸಹಾಯ ಕೇಂದ್ರ ಸ್ವೀಕರಿಸಿದೆ. ಚುನಾವಣಾ ದಿನದ ತುರ್ತು ಸಹಾಯಕ್ಕಾಗಿ ದಯವಿಟ್ಟು 1950 ಗೆ ಕರೆ ಮಾಡಿ.",

      verify_error_heading: "UDID ಪರಿಶೀಲಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ",
      err_invalid_format: "ದಯವಿಟ್ಟು ಮಾನ್ಯವಾದ 18-ಅಕ್ಷರಗಳ UDID ನಮೂದಿಸಿ (ಉದಾಹರಣೆ: KA2919880045123401).",
      err_not_found: "ಈ UDID ಸಕ್ರಿಯ ಮತದಾರರ ಪಟ್ಟಿಯಲ್ಲಿ ಕಂಡುಬಂದಿಲ್ಲ. ದಯವಿಟ್ಟು 18 ಅಕ್ಷರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
      err_not_eligible: "ಈ UDID ನೋಂದಾಯಿಸಲ್ಪಟ್ಟಿದೆ, ಆದರೆ ಪ್ರಸ್ತುತ ಈ ಸಾರ್ವತ್ರಿಕ ಚುನಾವಣೆಗೆ ಅರ್ಹವಾಗಿಲ್ಲ.",
      err_already_voted: "ಈ UDID ಗಾಗಿ ಮತವನ್ನು ಈಗಾಗಲೇ ದಾಖಲಿಸಲಾಗಿದೆ. ಪ್ರತಿಯೊಬ್ಬ ನಾಗರಿಕರು ಒಮ್ಮೆ ಮಾತ್ರ ಮತ ಚಲಾಯಿಸಬಹುದು.",
      err_system: "ಮತದಾರರ ಪರಿಶೀಲನೆ ಸೇವೆ ತಾತ್ಕಾಲಿಕವಾಗಿ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತಗಟ್ಟೆ ಅಧಿಕಾರಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ.",
      btn_back_verify: "ಮಾದರಿ ಐಡಿಗಳನ್ನು ನೋಡಿ",
      verified_kicker: "UDID ಯಶಸ್ವಿಯಾಗಿ ಪರಿಶೀಲಿಸಲಾಗಿದೆ",
      ballot_ready_msg: "ನಿಮ್ಮ ಮತಪತ್ರವನ್ನು ನಿಮಗಾಗಿ ಸಿದ್ಧಪಡಿಸಲಾಗಿದೆ.",
      label_voter_name: "ಮತದಾರರ ಹೆಸರು",
      label_constituency: "ಮತಕ್ಷೇತ್ರ",
      label_disability_cat: "ಗುರುತಿಸಲಾದ ಸಹಾಯ ವರ್ಗ",
      assist_notice_visual: "ಹೆಚ್ಚಿನ ಕಾಂಟ್ರಾಸ್ಟ್ ಪರದೆ ಮತ್ತು ಸ್ವಯಂಚಾಲಿತ ಧ್ವನಿ ಮಾರ್ಗದರ್ಶನ ಸಕ್ರಿಯವಾಗಿದೆ. ಮುಂದುವರಿಸಲು Enter ಒತ್ತಿರಿ.",
      assist_notice_cognitive: "ನಿಮಗಾಗಿ ಶಾಂತ ಮತ್ತು ಓದಲು ಸುಲಭವಾದ ಮತಪತ್ರವನ್ನು ಸಿದ್ಧಪಡಿಸಲಾಗಿದೆ. ಒಂದು ಸಮಯದಲ್ಲಿ ಒಬ್ಬ ಅಭ್ಯರ್ಥಿ ಕಾಣಿಸುತ್ತಾರೆ.",
      btn_proceed_ballot: "ಮತಪತ್ರಕ್ಕೆ ಮುಂದುವರಿಸಿ",
      ballot_title: "ಅಧಿಕೃತ ಸಾರ್ವತ್ರಿಕ ಚುನಾವಣಾ ಮತಪತ್ರ",
      ballot_subtitle: "ಕೆಳಗಿನಿಂದ ಒಂದು ಆಯ್ಕೆಯನ್ನು ಆರಿಸಿ. ನಿಮ್ಮ ಆಯ್ಕೆ ಸಂಪೂರ್ಣವಾಗಿ ಗೌಪ್ಯವಾಗಿರುತ್ತದೆ.",
      keyboard_guide_visual: "ಕೀಬೋರ್ಡ್ ನಿಯಂತ್ರಣಗಳು: ಆಯ್ಕೆ ಮಾಡಲು 1 ರಿಂದ 6 ಒತ್ತಿರಿ, ಪರಿಶೀಲಿಸಲು Enter, ಪಟ್ಟಿಯನ್ನು ಮತ್ತೆ ಕೇಳಲು R, ಧ್ವನಿ ನಿಲ್ಲಿಸಲು Space, ಹಿಂದಕ್ಕೆ ಹೋಗಲು B ಒತ್ತಿರಿ.",
      btn_repeat_audio: "ಮತಪತ್ರ ಧ್ವನಿ ಮತ್ತೆ ಕೇಳಿ (R)",
      hearing_ballot_hint: "ದೃಶ್ಯ ಸೂಚನೆ: ಕೆಳಗಿನ ಅಭ್ಯರ್ಥಿ ಕಾರ್ಡ್ ಆಯ್ಕೆ ಮಾಡಿ, ನಂತರ ಕೆಳಗಿನ ಆಯ್ಕೆಯನ್ನು ಪರಿಶೀಲಿಸಿ ಬಟನ್ ಒತ್ತಿರಿ.",
      btn_need_help_official: "ಸಹಾಯ ಬೇಕೇ? ಅಧಿಕಾರಿಯನ್ನು ಕರೆಯಿರಿ",
      official_help_text: "ಮತಗಟ್ಟೆ ಅಧಿಕಾರಿ ನಿಮಗೆ ಗೌಪ್ಯವಾಗಿ ಸಹಾಯ ಮಾಡಬಹುದು, ಅಥವಾ ಟೋಲ್-ಫ್ರೀ ಸಹಾಯವಾಣಿ 1950 ಗೆ ಕರೆ ಮಾಡಿ.",
      btn_listen: "ಕೇಳಿ",
      btn_choose_this: "ಈ ಅಭ್ಯರ್ಥಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
      btn_prev_candidate: "ಹಿಂದಿನ ಅಭ್ಯರ್ಥಿಯನ್ನು ನೋಡಿ",
      btn_next_candidate: "ಮುಂದಿನ ಅಭ್ಯರ್ಥಿಯನ್ನು ನೋಡಿ",
      btn_go_back: "ಹಿಂದಕ್ಕೆ ಹೋಗಿ",
      btn_review_choice: "ಆಯ್ಕೆ ಮಾಡಿದ ಅಭ್ಯರ್ಥಿಯನ್ನು ಪರಿಶೀಲಿಸಿ",
      review_heading: "ನಿಮ್ಮ ಆಯ್ಕೆಯನ್ನು ಪರಿಶೀಲಿಸಿ",
      you_selected_prefix: "ನೀವು ಆಯ್ಕೆ ಮಾಡಿರುವುದು:",
      btn_confirm_vote: "ಮತವನ್ನು ದೃಢೀಕರಿಸಿ",
      btn_change_choice: "ಆಯ್ಕೆಯನ್ನು ಬದಲಾಯಿಸಿ",
      thankyou_headline: "ಮತದಾನ ಮಾಡಿದ್ದಕ್ಕಾಗಿ ಧನ್ಯವಾದಗಳು. ಪ್ರತಿ ಮತವೂ ಮಹತ್ವದ್ದಾಗಿದೆ.",
      receipt_label: "ದೃಢೀಕರಣ ರಸೀದಿ ಸಂಖ್ಯೆ",
      receipt_secrecy: "ನಿಮ್ಮ ಗೌಪ್ಯತೆಗಾಗಿ, ಈ ರಸೀದಿ ಸಂಖ್ಯೆಯನ್ನು ಯಾದೃಚ್ಛಿಕವಾಗಿ ರಚಿಸಲಾಗಿದೆ ಮತ್ತು ನಿಮ್ಮ ಅಭ್ಯರ್ಥಿ ಆಯ್ಕೆಗೆ ಎಂದಿಗೂ ಲಿಂಕ್ ಮಾಡಲಾಗಿಲ್ಲ.",
      btn_back_home: "ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ",
      hearing_step_banner: "ದೃಶ್ಯ ಹಂತದ ಮಾರ್ಗದರ್ಶಿ — ಹಂತ",
      stepper_1: "1. ಐಡಿ ಪರಿಶೀಲನೆ",
      stepper_2: "2. ಮತಪತ್ರ ಸಿದ್ಧ",
      stepper_3: "3. ಅಭ್ಯರ್ಥಿ ಆಯ್ಕೆ",
      stepper_4: "4. ದೃಢೀಕರಣ"
    }
  };

  var CATEGORY_NAMES = {
    en: {
      VISUAL: "Visual Impairment / Blindness",
      LOW_VISION: "Low Vision",
      LOCOMOTOR: "Locomotor Disability",
      HEARING: "Hearing Impairment / Deaf",
      COGNITIVE: "Cognitive / Intellectual Disability",
      SPEECH: "Speech Impairment"
    },
    hi: {
      VISUAL: "दृष्टि बाधिता / नेत्रहीनता",
      LOW_VISION: "कम दृष्टि",
      LOCOMOTOR: "चलन-अक्षमता (लोकोमोटर)",
      HEARING: "श्रवण बाधिता",
      COGNITIVE: "संज्ञानात्मक / बौद्धिक दिव्यांगता",
      SPEECH: "वाक् बाधिता"
    },
    kn: {
      VISUAL: "ದೃಷ್ಟಿ ದೋಷ / ಅಂಧತ್ವ",
      LOW_VISION: "ಕಡಿಮೆ ದೃಷ್ಟಿ",
      LOCOMOTOR: "ಚಲನಶೀಲ ಅಂಗವೈಕಲ್ಯ",
      HEARING: "ಶ್ರವಣ ದೋಷ",
      COGNITIVE: "ಬೌದ್ಧಿಕ / ಅರಿವಿನ ಅಂಗವೈಕಲ್ಯ",
      SPEECH: "ಮಾತು ದೋಷ"
    }
  };

  var AUDIO_PROMPTS = {
    en: {
      ballot_welcome: "Welcome to your accessible ballot. Listen carefully to each option.",
      option_prefix: "Option",
      ballot_controls: "Press the number key of your choice, 1 to 6, then press Enter to confirm. Press R to hear the list again. Press B to go back. Press Space to pause or resume.",
      selected_prefix: "Selected option",
      press_enter_review: "Press Enter to review your selection.",
      select_first: "Please press a number key from 1 to 6 first.",
      verified_prefix: "Verification successful. Your ballot has been set up for you. Press Enter to proceed to the ballot.",
      review_prefix: "You selected",
      review_controls: "Press Enter to confirm your vote, or press B to change your selection.",
      hearing_selected: "Selected:"
    },
    hi: {
      ballot_welcome: "आपके सुलभ मतपत्र में स्वागत है। कृपया प्रत्येक विकल्प को ध्यान से सुनें।",
      option_prefix: "विकल्प",
      ballot_controls: "अपनी पसंद की संख्या 1 से 6 दबाएँ, फिर पुष्टि के लिए Enter दबाएँ। सूची फिर सुनने के लिए R दबाएँ। वापस जाने के लिए B दबाएँ।",
      selected_prefix: "चयनित विकल्प",
      press_enter_review: "समीक्षा के लिए Enter दबाएँ।",
      select_first: "कृपया पहले 1 से 6 में से कोई संख्या दबाएँ।",
      verified_prefix: "सत्यापन सफल हुआ। आपका मतपत्र तैयार है। आगे बढ़ने के लिए Enter दबाएँ।",
      review_prefix: "आपने चुना है",
      review_controls: "अपना वोट पक्का करने के लिए Enter दबाएँ, या बदलने के लिए B दबाएँ।",
      hearing_selected: "चयनित:"
    },
    kn: {
      ballot_welcome: "ನಿಮ್ಮ ಸುಲಭ ಮತಪತ್ರಕ್ಕೆ ಸ್ವಾಗತ. ಪ್ರತಿಯೊಂದು ಆಯ್ಕೆಯನ್ನು ಗಮನವಿಟ್ಟು ಕೇಳಿ.",
      option_prefix: "ಆಯ್ಕೆ",
      ballot_controls: "ನಿಮ್ಮ ಆಯ್ಕೆಯ ಸಂಖ್ಯೆ 1 ರಿಂದ 6 ಒತ್ತಿರಿ, ನಂತರ ದೃಢೀಕರಿಸಲು Enter ಒತ್ತಿರಿ. ಪಟ್ಟಿಯನ್ನು ಮತ್ತೆ ಕೇಳಲು R ಒತ್ತಿರಿ. ಹಿಂದಕ್ಕೆ ಹೋಗಲು B ಒತ್ತಿರಿ.",
      selected_prefix: "ಆಯ್ಕೆ ಮಾಡಿದ ಸಂಖ್ಯೆ",
      press_enter_review: "ಪರಿಶೀಲಿಸಲು Enter ಒತ್ತಿರಿ.",
      select_first: "ದಯವಿಟ್ಟು ಮೊದಲು 1 ರಿಂದ 6 ರೊಳಗಿನ ಸಂಖ್ಯೆಯನ್ನು ಒತ್ತಿರಿ.",
      verified_prefix: "ಪರಿಶೀಲನೆ ಯಶಸ್ವಿಯಾಗಿದೆ. ನಿಮ್ಮ ಮತಪತ್ರ ಸಿದ್ಧವಾಗಿದೆ. ಮುಂದುವರಿಸಲು Enter ಒತ್ತಿರಿ.",
      review_prefix: "ನೀವು ಆಯ್ಕೆ ಮಾಡಿರುವುದು",
      review_controls: "ನಿಮ್ಮ ಮತವನ್ನು ದೃಢೀಕರಿಸಲು Enter ಒತ್ತಿರಿ, ಅಥವಾ ಬದಲಾಯಿಸಲು B ಒತ್ತಿರಿ.",
      hearing_selected: "ಆಯ್ಕೆ ಮಾಡಲಾಗಿದೆ:"
    }
  };

  function getSavedLang() {
    var bodyLang = document.body.getAttribute("data-lang");
    var stored = localStorage.getItem("vh_lang");
    var lang = stored || bodyLang || "en";
    if (!I18N[lang]) lang = "en";
    return lang;
  }

  var currentLang = getSavedLang();
  var isSpeakingPage = false;

  function speakText(text, langCode, onEnd) {
    if (!("speechSynthesis" in window) || !text) return;
    window.speechSynthesis.cancel();
    var utter = new SpeechSynthesisUtterance(text);
    var bcp = langCode === "hi" ? "hi-IN" : langCode === "kn" ? "kn-IN" : "en-IN";
    utter.lang = bcp;
    utter.rate = 0.94;
    var voices = window.speechSynthesis.getVoices();
    for (var i = 0; i < voices.length; i++) {
      if (voices[i].lang && voices[i].lang.toLowerCase().indexOf(langCode) === 0) {
        utter.voice = voices[i];
        break;
      }
    }
    if (onEnd) utter.onend = onEnd;
    window.speechSynthesis.speak(utter);
  }

  function applyLanguage(lang) {
    if (!I18N[lang]) lang = "en";
    currentLang = lang;
    localStorage.setItem("vh_lang", lang);
    document.documentElement.lang = lang;
    document.body.setAttribute("data-lang", lang);

    var dict = I18N[lang];
    var els = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < els.length; i++) {
      var key = els[i].getAttribute("data-i18n");
      if (dict[key]) {
        els[i].textContent = dict[key];
      }
    }

    var hiddenInputs = document.querySelectorAll(".lang-hidden-input");
    for (var j = 0; j < hiddenInputs.length; j++) {
      hiddenInputs[j].value = lang;
    }

    var langBtns = document.querySelectorAll("[data-set-lang]");
    for (var k = 0; k < langBtns.length; k++) {
      var btnLang = langBtns[k].getAttribute("data-set-lang");
      langBtns[k].classList.toggle("active-lang", btnLang === lang);
      langBtns[k].setAttribute("aria-pressed", btnLang === lang ? "true" : "false");
    }

    /* Update dynamic candidate cards if present */
    var candCards = document.querySelectorAll(".candidate-card");
    for (var m = 0; m < candCards.length; m++) {
      var card = candCards[m];
      var cname = card.getAttribute("data-name-" + lang);
      var cparty = card.getAttribute("data-party-" + lang);
      var nameEl = card.querySelector(".candidate-name");
      var partyEl = card.querySelector(".candidate-party");
      if (cname && nameEl) nameEl.textContent = cname;
      if (cparty && partyEl) partyEl.textContent = cparty;
    }

    /* Update review selected card if present */
    var reviewBox = document.getElementById("review-summary-box");
    if (reviewBox) {
      var rname = reviewBox.getAttribute("data-name-" + lang);
      var rparty = reviewBox.getAttribute("data-party-" + lang);
      var rnEl = reviewBox.querySelector(".selected-name");
      var rpEl = reviewBox.querySelector(".selected-party");
      if (rname && rnEl) rnEl.textContent = rname;
      if (rparty && rpEl) rpEl.textContent = rparty;
    }

    /* Update detected disability label if present */
    var catEl = document.getElementById("detected-category-text");
    if (catEl) {
      var codes = (catEl.getAttribute("data-category-codes") || "").split(/[+, ]+/);
      var labels = [];
      for (var c = 0; c < codes.length; c++) {
        if (CATEGORY_NAMES[lang][codes[c]]) {
          labels.push(CATEGORY_NAMES[lang][codes[c]]);
        }
      }
      if (labels.length > 0) {
        catEl.textContent = labels.join(" + ");
      }
    }
  }

  /* Font size controls */
  var fontScale = parseFloat(localStorage.getItem("vh_font_scale") || "1");
  if (isNaN(fontScale) || fontScale < 0.85 || fontScale > 1.45) fontScale = 1;

  function applyFontScale(scale) {
    fontScale = Math.min(1.45, Math.max(0.85, scale));
    localStorage.setItem("vh_font_scale", fontScale.toFixed(2));
    document.documentElement.style.fontSize = Math.round(16 * fontScale) + "px";
  }

  /* High contrast toggle */
  var contrastOn = localStorage.getItem("vh_contrast") === "1";
  function applyContrast(on) {
    contrastOn = !!on;
    localStorage.setItem("vh_contrast", contrastOn ? "1" : "0");
    document.body.classList.toggle("high-contrast", contrastOn);
    var cBtn = document.getElementById("btn-contrast");
    if (cBtn) cBtn.setAttribute("aria-pressed", contrastOn ? "true" : "false");
  }

  /* Read Aloud Toolbar Button */
  function setupReadAloudButton() {
    var readBtn = document.getElementById("btn-read-aloud");
    if (!readBtn) return;

    readBtn.addEventListener("click", function () {
      if (!("speechSynthesis" in window)) return;
      if (isSpeakingPage) {
        window.speechSynthesis.cancel();
        isSpeakingPage = false;
        readBtn.setAttribute("aria-pressed", "false");
        readBtn.textContent = I18N[currentLang].btn_read_aloud;
        return;
      }
      var main = document.getElementById("main-content");
      var text = main ? main.innerText.replace(/\s+/g, " ").trim() : "";
      if (!text) return;
      isSpeakingPage = true;
      readBtn.setAttribute("aria-pressed", "true");
      readBtn.textContent = I18N[currentLang].btn_stop_reading;
      speakText(text, currentLang, function () {
        isSpeakingPage = false;
        readBtn.setAttribute("aria-pressed", "false");
        readBtn.textContent = I18N[currentLang].btn_read_aloud;
      });
    });
  }

  /* Ballot & Disability Automation */
  function getBallotSpeechScript() {
    var p = AUDIO_PROMPTS[currentLang];
    var parts = [p.ballot_welcome];
    var cards = document.querySelectorAll(".candidate-card");
    for (var i = 0; i < cards.length; i++) {
      var num = cards[i].getAttribute("data-option-num");
      var name = cards[i].getAttribute("data-name-" + currentLang) || "";
      var party = cards[i].getAttribute("data-party-" + currentLang) || "";
      parts.push(p.option_prefix + " " + num + ": " + name + ", " + party + ".");
    }
    parts.push(p.ballot_controls);
    return parts.join(" ");
  }

  function setupDisabilityAutomation() {
    var disabilityAttr = document.body.getAttribute("data-disability") || "";
    var tokens = disabilityAttr.split(/\s+/).filter(Boolean);
    var page = document.body.getAttribute("data-page") || "";

    var isVisual = tokens.indexOf("VISUAL") >= 0;
    var isLowVision = tokens.indexOf("LOW_VISION") >= 0;
    var isHearing = tokens.indexOf("HEARING") >= 0;
    var isCognitive = tokens.indexOf("COGNITIVE") >= 0;

    /* Individual card Listen buttons */
    var listenBtns = document.querySelectorAll("[data-listen-option]");
    for (var i = 0; i < listenBtns.length; i++) {
      listenBtns[i].addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        var num = this.getAttribute("data-listen-option");
        var card = document.querySelector('.candidate-card[data-option-num="' + num + '"]');
        if (!card) return;
        var p = AUDIO_PROMPTS[currentLang];
        var msg = p.option_prefix + " " + num + ": " +
          (card.getAttribute("data-name-" + currentLang) || "") + ", " +
          (card.getAttribute("data-party-" + currentLang) || "") + ".";
        speakText(msg, currentLang);
      });
    }

    /* Cognitive One-Card-At-A-Time Wizard */
    if (page === "ballot" && isCognitive) {
      var cards = Array.prototype.slice.call(document.querySelectorAll(".candidate-card"));
      var activeIndex = 0;
      var progressEl = document.getElementById("cognitive-progress");

      function updateCognitiveCard() {
        for (var idx = 0; idx < cards.length; idx++) {
          cards[idx].classList.toggle("is-active-card", idx === activeIndex);
        }
        if (progressEl) {
          progressEl.textContent = (activeIndex + 1) + " / " + cards.length;
        }
      }

      var prevBtn = document.getElementById("btn-prev-card");
      var nextBtn = document.getElementById("btn-next-card");
      if (prevBtn) {
        prevBtn.addEventListener("click", function () {
          activeIndex = (activeIndex - 1 + cards.length) % cards.length;
          updateCognitiveCard();
        });
      }
      if (nextBtn) {
        nextBtn.addEventListener("click", function () {
          activeIndex = (activeIndex + 1) % cards.length;
          updateCognitiveCard();
        });
      }

      var chooseBtns = document.querySelectorAll("[data-choose-one]");
      for (var cb = 0; cb < chooseBtns.length; cb++) {
        chooseBtns[cb].addEventListener("click", function (e) {
          e.preventDefault();
          e.stopPropagation();
          var val = this.getAttribute("data-choose-one");
          var radio = document.querySelector('.candidate-radio[value="' + val + '"]');
          if (radio) radio.checked = true;
          var form = document.getElementById("ballotForm");
          if (form) form.submit();
        });
      }

      var helpBtn = document.getElementById("btn-official-help");
      var helpPanel = document.getElementById("official-help-panel");
      if (helpBtn && helpPanel) {
        helpBtn.addEventListener("click", function () {
          helpPanel.hidden = !helpPanel.hidden;
        });
      }

      updateCognitiveCard();
    }

    /* Hearing Visual Flash Alert on selection */
    if (page === "ballot" && isHearing) {
      var radios = document.querySelectorAll(".candidate-radio");
      var alertBox = document.getElementById("hearing-visual-alert");
      for (var r = 0; r < radios.length; r++) {
        radios[r].addEventListener("change", function () {
          var card = this.closest(".candidate-card");
          if (!card || !alertBox) return;
          var cname = card.getAttribute("data-name-" + currentLang) || "";
          alertBox.textContent = AUDIO_PROMPTS[currentLang].hearing_selected + " " + cname;
          alertBox.classList.remove("visual-flash");
          void alertBox.offsetWidth;
          alertBox.classList.add("visual-flash");
        });
      }
    }

    /* Auto-read and Keyboard Controls for Visual Impairment / Low Vision */
    if (isVisual || isLowVision) {
      var p = AUDIO_PROMPTS[currentLang];
      if (page === "verified") {
        setTimeout(function () {
          speakText(p.verified_prefix, currentLang);
        }, 350);
        document.addEventListener("keydown", function (e) {
          if (e.key === "Enter") {
            var proceedForm = document.getElementById("proceedBallotForm");
            if (proceedForm && document.activeElement.tagName !== "A" && document.activeElement.tagName !== "BUTTON") {
              e.preventDefault();
              proceedForm.submit();
            }
          }
        });
      } else if (page === "ballot") {
        setTimeout(function () {
          speakText(getBallotSpeechScript(), currentLang);
        }, 400);

        var repeatBtn = document.getElementById("btn-repeat-ballot");
        if (repeatBtn) {
          repeatBtn.addEventListener("click", function () {
            speakText(getBallotSpeechScript(), currentLang);
          });
        }

        document.addEventListener("keydown", function (e) {
          if (e.target && (e.target.tagName === "INPUT" && e.target.type === "text")) return;
          var key = e.key;
          if (key >= "1" && key <= "6") {
            var radio = document.querySelector('.candidate-radio[value="' + key + '"]');
            if (radio) {
              radio.checked = true;
              radio.focus();
              var card = radio.closest(".candidate-card");
              var name = card ? (card.getAttribute("data-name-" + currentLang) || "") : "";
              var party = card ? (card.getAttribute("data-party-" + currentLang) || "") : "";
              speakText(AUDIO_PROMPTS[currentLang].selected_prefix + " " + key + ": " + name + ", " + party + ". " + AUDIO_PROMPTS[currentLang].press_enter_review, currentLang);
            }
          } else if (e.key === "r" || e.key === "R") {
            e.preventDefault();
            speakText(getBallotSpeechScript(), currentLang);
          } else if (key === "b" || key === "B") {
            e.preventDefault();
            window.location.href = "/vote.html";
          } else if (key === " ") {
            if (e.target.tagName !== "BUTTON" && e.target.tagName !== "A") {
              e.preventDefault();
              if ("speechSynthesis" in window) {
                if (window.speechSynthesis.paused) {
                  window.speechSynthesis.resume();
                } else if (window.speechSynthesis.speaking) {
                  window.speechSynthesis.pause();
                }
              }
            }
          } else if (key === "Enter") {
            if (e.target && e.target.tagName === "BUTTON") return;
            var checked = document.querySelector(".candidate-radio:checked");
            var ballotForm = document.getElementById("ballotForm");
            if (checked && ballotForm) {
              e.preventDefault();
              ballotForm.submit();
            } else if (!checked) {
              e.preventDefault();
              speakText(AUDIO_PROMPTS[currentLang].select_first, currentLang);
            }
          }
        });
      } else if (page === "review") {
        var box = document.getElementById("review-summary-box");
        var speakReview = function () {
          if (!box) return;
          var rname = box.getAttribute("data-name-" + currentLang) || "";
          var rparty = box.getAttribute("data-party-" + currentLang) || "";
          speakText(AUDIO_PROMPTS[currentLang].review_prefix + ": " + rname + ", " + rparty + ". " + AUDIO_PROMPTS[currentLang].review_controls, currentLang);
        };
        setTimeout(speakReview, 350);
        document.addEventListener("keydown", function (e) {
          if (e.key === "Enter") {
            if (e.target && e.target.tagName === "BUTTON") return;
            var confirmForm = document.getElementById("confirmVoteForm");
            if (confirmForm) {
              e.preventDefault();
              confirmForm.submit();
            }
          } else if (e.key === "b" || e.key === "B") {
            e.preventDefault();
            var changeForm = document.getElementById("changeVoteForm");
            if (changeForm) changeForm.submit();
          } else if (e.key === "r" || e.key === "R") {
            e.preventDefault();
            speakReview();
          }
        });
      }
    }
  }

  /* Sample UDID fill buttons & Contact form */
  function setupForms() {
    var sampleBtns = document.querySelectorAll("[data-sample-udid]");
    var udidInput = document.getElementById("udid-input");
    for (var i = 0; i < sampleBtns.length; i++) {
      sampleBtns[i].addEventListener("click", function () {
        if (!udidInput) return;
        udidInput.value = this.getAttribute("data-sample-udid") || "";
        udidInput.focus();
      });
    }

    var contactForm = document.getElementById("contactForm");
    if (contactForm) {
      contactForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var feedback = document.getElementById("contact-feedback");
        var formData = new FormData(contactForm);
        var payload = {
          name: formData.get("name") || "",
          udid: formData.get("udid") || "",
          topic: formData.get("topic") || "",
          message: formData.get("message") || ""
        };
        fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        })
          .then(function () {
            if (feedback) {
              feedback.hidden = false;
              feedback.textContent = I18N[currentLang].contact_sent_msg;
            }
            contactForm.reset();
          })
          .catch(function () {
            if (feedback) {
              feedback.hidden = false;
              feedback.textContent = I18N[currentLang].contact_sent_msg;
            }
          });
      });
    }
  }

  function init() {
    applyFontScale(fontScale);
    applyContrast(contrastOn);
    applyLanguage(currentLang);

    var langBtns = document.querySelectorAll("[data-set-lang]");
    for (var i = 0; i < langBtns.length; i++) {
      langBtns[i].addEventListener("click", function () {
        var targetLang = this.getAttribute("data-set-lang");
        applyLanguage(targetLang);
      });
    }

    var btnDec = document.getElementById("btn-font-dec");
    var btnReset = document.getElementById("btn-font-reset");
    var btnInc = document.getElementById("btn-font-inc");
    var btnContrast = document.getElementById("btn-contrast");

    if (btnDec) btnDec.addEventListener("click", function () { applyFontScale(fontScale - 0.1); });
    if (btnReset) btnReset.addEventListener("click", function () { applyFontScale(1); });
    if (btnInc) btnInc.addEventListener("click", function () { applyFontScale(fontScale + 0.1); });
    if (btnContrast) btnContrast.addEventListener("click", function () { applyContrast(!contrastOn); });

    setupReadAloudButton();
    setupDisabilityAutomation();
    setupForms();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
