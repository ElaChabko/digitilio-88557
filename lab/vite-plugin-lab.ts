/**
 * Design lab – wtyczka Vite działająca WYŁĄCZNIE w `vite dev` (apply: "serve").
 *
 * - /lab            -> przekierowanie na /lab/ (lab/index.html, powłoka do głosowania)
 * - /lab/frame.html -> pojedynczy wariant w izolacji (ładowany w <iframe>)
 * - GET  /__lab/votes -> zawartość lab/votes.json
 * - POST /__lab/votes -> dopisuje jeden rekord do lab/votes.json
 *
 * Build produkcyjny (vite build, SSR, prerender, sitemap) w ogóle tej wtyczki
 * nie uruchamia, a lab/index.html nie jest wejściem Rollupa.
 */
import fs from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";

const VOTES_FILE = path.resolve(__dirname, "votes.json");
const VOTES = new Set(["yes", "no", "skip", "undo", "comment"]);

type VoteRecord = {
  round: string;
  voter: string;
  variant_id: string;
  vote: string;
  comment: string | null;
  ts: string;
};

const readVotes = (): VoteRecord[] => {
  try {
    const raw = fs.readFileSync(VOTES_FILE, "utf-8").trim();
    return raw ? (JSON.parse(raw) as VoteRecord[]) : [];
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
};

const writeVotes = (records: VoteRecord[]) => {
  const tmp = `${VOTES_FILE}.tmp`;
  fs.writeFileSync(tmp, `${JSON.stringify(records, null, 2)}\n`);
  fs.renameSync(tmp, VOTES_FILE);
};

const readBody = (req: NodeJS.ReadableStream) =>
  new Promise<string>((resolve, reject) => {
    let data = "";
    req.on("data", (chunk) => {
      data += chunk;
      if (data.length > 20_000) reject(new Error("Body too large"));
    });
    req.on("end", () => resolve(data));
    req.on("error", reject);
  });

const validate = (input: unknown): VoteRecord => {
  const r = input as Partial<VoteRecord>;
  const isText = (v: unknown, max = 80) =>
    typeof v === "string" && v.trim().length > 0 && v.length <= max;

  if (!isText(r.round, 20) || !/^r\d+$/.test(r.round as string))
    throw new Error("round");
  if (!isText(r.voter, 40)) throw new Error("voter");
  if (!isText(r.variant_id, 80)) throw new Error("variant_id");
  if (!VOTES.has(r.vote as string)) throw new Error("vote");
  if (r.comment != null && (typeof r.comment !== "string" || r.comment.length > 4000))
    throw new Error("comment");
  if (r.vote === "comment" && !isText(r.comment, 4000)) throw new Error("comment");

  return {
    round: r.round as string,
    voter: r.voter as string,
    variant_id: r.variant_id as string,
    vote: r.vote as string,
    comment: r.comment ? r.comment.trim() : null,
    ts: new Date().toISOString(),
  };
};

export function labPlugin(): Plugin {
  // Zapisy po kolei, żeby dwa szybkie głosy nie nadpisały się nawzajem.
  let queue: Promise<unknown> = Promise.resolve();

  return {
    name: "digitilio-design-lab",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = new URL(req.url ?? "/", "http://lab.local");

        if (url.pathname === "/lab") {
          res.statusCode = 302;
          res.setHeader("Location", `/lab/${url.search}`);
          res.end();
          return;
        }

        if (url.pathname.startsWith("/lab/") || url.pathname.startsWith("/__lab/")) {
          res.setHeader("X-Robots-Tag", "noindex, nofollow");
        }

        if (url.pathname !== "/__lab/votes") {
          next();
          return;
        }

        const send = (status: number, body: unknown) => {
          res.statusCode = status;
          res.setHeader("Content-Type", "application/json; charset=utf-8");
          res.setHeader("Cache-Control", "no-store");
          res.end(JSON.stringify(body));
        };

        if (req.method === "GET") {
          try {
            send(200, readVotes());
          } catch (error) {
            send(500, { error: String(error) });
          }
          return;
        }

        if (req.method === "POST") {
          queue = queue
            .then(async () => {
              const record = validate(JSON.parse(await readBody(req)));
              const records = readVotes();
              records.push(record);
              writeVotes(records);
              send(201, record);
            })
            .catch((error) => send(400, { error: `Nieprawidłowy głos: ${String(error.message ?? error)}` }));
          return;
        }

        send(405, { error: "Method not allowed" });
      });
    },
  };
}
