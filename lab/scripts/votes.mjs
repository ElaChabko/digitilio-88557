#!/usr/bin/env node
/**
 * Wyniki design labu:  npm run lab:votes [-- --round r1] [-- --json]
 *
 * Czyta lab/votes.json (dziennik zdarzeń: yes/no/skip/undo/comment), odtwarza
 * stan per osoba i wypisuje wyniki rundy: osobno Marek, osobno Ela i razem,
 * plus pytania TAK/NIE, komentarze i zestawienie skilli.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const labDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const argValue = (name) => {
  const i = args.indexOf(name);
  return i === -1 ? null : args[i + 1];
};

const records = JSON.parse(fs.readFileSync(path.join(labDir, "votes.json"), "utf-8") || "[]");
const roundsDir = path.join(labDir, "rounds");
const allRounds = fs
  .readdirSync(roundsDir)
  .filter((r) => /^r\d+$/.test(r))
  .sort((a, b) => Number(a.slice(1)) - Number(b.slice(1)));

const round = argValue("--round") ?? allRounds.at(-1);
if (!allRounds.includes(round)) {
  console.error(`Nie ma rundy ${round}. Dostępne: ${allRounds.join(", ")}`);
  process.exit(1);
}

/* ---------------- Dane rundy ---------------- */

const variantDirs = fs
  .readdirSync(path.join(roundsDir, round), { withFileTypes: true })
  .filter((d) => d.isDirectory() && fs.existsSync(path.join(roundsDir, round, d.name, "meta.json")));

const metas = new Map(
  variantDirs.map((d) => {
    const meta = JSON.parse(fs.readFileSync(path.join(roundsDir, round, d.name, "meta.json"), "utf-8"));
    return [d.name, { ...meta, id: d.name }];
  }),
);

const questionsFile = path.join(roundsDir, round, "questions.json");
const questions = fs.existsSync(questionsFile) ? JSON.parse(fs.readFileSync(questionsFile, "utf-8")) : [];

/* ---------------- Odtworzenie dziennika ---------------- */

const roundRecords = records.filter((r) => r.round === round);
const voters = [...new Set(roundRecords.map((r) => r.voter))].sort();

const stateFor = (voter) => {
  const votes = new Map();
  const comments = new Map();
  for (const r of roundRecords) {
    if (r.voter !== voter) continue;
    if (r.vote === "undo") votes.delete(r.variant_id);
    else if (r.vote === "comment") comments.set(r.variant_id, [...(comments.get(r.variant_id) ?? []), r.comment]);
    else votes.set(r.variant_id, r.vote);
  }
  return { votes, comments };
};

const states = Object.fromEntries(voters.map((v) => [v, stateFor(v)]));

const MARK = { yes: "TAK", no: "nie", skip: "pom." };
const COMMUNITY = new Set(["ui-ux-pro-max", "impeccable"]);
const isCommunity = (meta) => (meta.skills ?? []).some((s) => COMMUNITY.has(s));

const score = (id, who = voters) => {
  let yes = 0;
  let no = 0;
  let skip = 0;
  for (const v of who) {
    const vote = states[v].votes.get(id);
    if (vote === "yes") yes++;
    else if (vote === "no") no++;
    else if (vote === "skip") skip++;
  }
  return { yes, no, skip, net: yes - no };
};

const variantIds = [...metas.keys()];
const rank = (who) =>
  [...variantIds].sort((a, b) => {
    const sa = score(a, who);
    const sb = score(b, who);
    return sb.net - sa.net || sb.yes - sa.yes || a.localeCompare(b);
  });

/* ---------------- JSON ---------------- */

if (args.includes("--json")) {
  console.log(
    JSON.stringify(
      {
        round,
        voters,
        variants: variantIds.map((id) => ({
          ...metas.get(id),
          byVoter: Object.fromEntries(voters.map((v) => [v, states[v].votes.get(id) ?? null])),
          comments: Object.fromEntries(voters.map((v) => [v, states[v].comments.get(id) ?? []])),
          ...score(id),
        })),
        questions: questions.map((q) => ({
          ...q,
          byVoter: Object.fromEntries(voters.map((v) => [v, states[v].votes.get(`q:${q.id}`) ?? null])),
          comments: Object.fromEntries(voters.map((v) => [v, states[v].comments.get(`q:${q.id}`) ?? []])),
        })),
      },
      null,
      2,
    ),
  );
  process.exit(0);
}

/* ---------------- Raport tekstowy ---------------- */

const pad = (s, n) => String(s).padEnd(n);
const line = (ch = "─") => console.log(ch.repeat(78));

console.log(`\nDESIGN LAB · runda ${round.slice(1)} · ${variantIds.length} wariantów · ${questions.length} pytań`);
if (!voters.length) {
  console.log("Brak głosów w tej rundzie.\n");
  process.exit(0);
}
const total = variantIds.length + questions.length;
console.log(
  `Głosujący: ${voters.map((v) => `${v} (${states[v].votes.size}/${total})`).join(", ")}`,
);

const printRanking = (title, who) => {
  line();
  console.log(title);
  line();
  rank(who).forEach((id, i) => {
    const m = metas.get(id);
    const s = score(id, who);
    const perVoter =
      who.length > 1 ? `  [${who.map((v) => `${v[0]}:${MARK[states[v].votes.get(id)] ?? "–"}`).join(" ")}]` : "";
    const verdict = who.length === 1 ? MARK[states[who[0]].votes.get(id)] ?? "–" : `${s.net >= 0 ? "+" : ""}${s.net}`;
    console.log(
      `${pad(`${i + 1}.`, 4)}${pad(verdict, 6)}${pad(id, 5)}${pad(m.name, 34)}${m.baseline ? " ← WARIANT 0" : ""}${perVoter}`,
    );
  });
};

for (const v of voters) printRanking(`WARIANTY · ${v}`, [v]);
if (voters.length > 1) printRanking("WARIANTY · RAZEM (tak − nie)", voters);

// Pytania
if (questions.length) {
  line();
  console.log("PYTANIA TAK/NIE");
  line();
  for (const q of questions) {
    const answers = voters.map((v) => `${v}: ${MARK[states[v].votes.get(`q:${q.id}`)] ?? "–"}`).join("   ");
    const vals = voters.map((v) => states[v].votes.get(`q:${q.id}`)).filter((x) => x === "yes" || x === "no");
    const agree = voters.length > 1 && vals.length === voters.length && new Set(vals).size === 1 ? "  ✓ zgodnie" : "";
    console.log(`${pad(q.text.slice(0, 54), 56)}${answers}${agree}`);
  }
}

// Komentarze
const commentLines = [];
for (const v of voters) {
  for (const [id, list] of states[v].comments) {
    const label = id.startsWith("q:")
      ? `pytanie „${questions.find((q) => `q:${q.id}` === id)?.text ?? id}”`
      : `${id} ${metas.get(id)?.name ?? ""}`;
    for (const c of list) commentLines.push(`${v} · ${label}: „${c}”`);
  }
}
if (commentLines.length) {
  line();
  console.log("KOMENTARZE");
  line();
  commentLines.forEach((c) => console.log(c));
}

// Skille
const groups = new Map();
const add = (key, id) => {
  const g = groups.get(key) ?? { yes: 0, no: 0, skip: 0, variants: new Set() };
  const s = score(id);
  g.yes += s.yes;
  g.no += s.no;
  g.skip += s.skip;
  g.variants.add(id);
  groups.set(key, g);
};
for (const id of variantIds) {
  const m = metas.get(id);
  if (m.baseline) continue;
  add(`kombinacja: ${[...m.skills].sort().join(" + ")}`, id);
  add(`projektant ${m.designer}`, id);
  add(isCommunity(m) ? "skille społeczności (ui-ux-pro-max / impeccable)" : "tylko skille oficjalne", id);
  if (m.kind) add(`rodzaj: ${m.kind}`, id);
  for (const f of m.family ?? []) add(`rodzina: ${f}`, id);
}
line();
console.log("SKILLE I PROJEKTANCI (głosy obu osób, % TAK z głosów tak/nie)");
line();
[...groups.entries()]
  .map(([key, g]) => ({ key, ...g, rate: g.yes + g.no ? g.yes / (g.yes + g.no) : 0 }))
  .sort((a, b) => b.rate - a.rate || b.yes - a.yes)
  .forEach((g) =>
    console.log(
      `${pad(`${Math.round(g.rate * 100)}%`, 6)}${pad(`${g.yes} tak / ${g.no} nie / ${g.skip} pom.`, 26)}${g.key} (${g.variants.size} war.)`,
    ),
  );
console.log("");
