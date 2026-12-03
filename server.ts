import { execFile, execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import express from "express";
import { createServer as createViteServer } from "vite";

const PORT = Number(process.env.PORT || 3000);
const ROOT_DIR = process.cwd();
const CGI_SRC = path.resolve(ROOT_DIR, "backend", "voting_cgi.c");
const CGI_BIN = path.resolve(ROOT_DIR, "backend", "voting_cgi");
const DATA_DIR = path.resolve(ROOT_DIR, "data");
const MAX_CGI_BODY = 16384;

function ensureCgiCompiled(): void {
  const needsCompile =
    !fs.existsSync(CGI_BIN) ||
    (fs.existsSync(CGI_SRC) &&
      fs.statSync(CGI_SRC).mtimeMs > fs.statSync(CGI_BIN).mtimeMs);

  if (needsCompile && fs.existsSync(CGI_SRC)) {
    execFileSync("gcc", ["-O2", "-Wall", "-Wextra", "-o", CGI_BIN, CGI_SRC], {
      stdio: "inherit",
    });
  }
}

function readRawBody(req: express.Request, maxBytes: number): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let total = 0;
    req.on("data", (chunk: Buffer) => {
      total += chunk.length;
      if (total > maxBytes) {
        reject(new Error("Request payload too large"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

async function startServer(): Promise<void> {
  ensureCgiCompiled();

  const app = express();

  app.all("/cgi-bin/voting.cgi", async (req, res) => {
    try {
      const method = req.method.toUpperCase();
      if (method !== "GET" && method !== "POST") {
        res.status(405).type("text/plain").send("Method Not Allowed");
        return;
      }

      const rawBody =
        method === "POST" ? await readRawBody(req, MAX_CGI_BODY) : Buffer.alloc(0);

      const queryIdx = req.originalUrl.indexOf("?");
      const queryString = queryIdx >= 0 ? req.originalUrl.slice(queryIdx + 1) : "";

      const env: NodeJS.ProcessEnv = {
        PATH: process.env.PATH,
        REQUEST_METHOD: method,
        QUERY_STRING: queryString,
        CONTENT_LENGTH: String(rawBody.length),
        CONTENT_TYPE: req.headers["content-type"] || "application/x-www-form-urlencoded",
        VOTING_DATA_DIR: DATA_DIR,
      };

      const child = execFile(
        CGI_BIN,
        [],
        {
          cwd: ROOT_DIR,
          env,
          encoding: "buffer",
          maxBuffer: 1024 * 1024,
        },
        (err, stdout) => {
          if (err) {
            res.status(500).type("text/plain").send("Unable to process voting request.");
            return;
          }

          const outText = stdout.toString("utf8");
          let sepIdx = outText.indexOf("\r\n\r\n");
          let sepLen = 4;
          if (sepIdx < 0) {
            sepIdx = outText.indexOf("\n\n");
            sepLen = 2;
          }

          if (sepIdx >= 0) {
            const headerBlock = outText.slice(0, sepIdx);
            const htmlBody = outText.slice(sepIdx + sepLen);
            const headers = headerBlock.split(/\r?\n/);
            for (const line of headers) {
              const colon = line.indexOf(":");
              if (colon > 0) {
                const name = line.slice(0, colon).trim();
                const value = line.slice(colon + 1).trim();
                if (name.toLowerCase() === "content-type") {
                  res.setHeader("Content-Type", value);
                }
              }
            }
            res.status(200).send(htmlBody);
          } else {
            res.status(200).type("text/html; charset=utf-8").send(outText);
          }
        }
      );

      if (child.stdin) {
        if (rawBody.length > 0) {
          child.stdin.write(rawBody);
        }
        child.stdin.end();
      }
    } catch {
      res.status(400).type("text/plain").send("Invalid request.");
    }
  });

  app.post("/api/contact", express.json({ limit: "16kb" }), (req, res) => {
    const body = req.body as Record<string, unknown> | undefined;
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const message = typeof body?.message === "string" ? body.message.trim() : "";
    if (!name || !message) {
      res.status(400).json({ ok: false });
      return;
    }
    res.status(200).json({ ok: true });
  });

  if (process.env.NODE_ENV === "production") {
    const distDir = path.resolve(ROOT_DIR, "dist");
    app.use(express.static(distDir));
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "mpa",
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Voting Helper server running on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Server failed to start:", err);
  process.exit(1);
});
