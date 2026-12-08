export type Vote = "yes" | "no" | "skip";

export type VoteRecord = {
  round: string;
  voter: string;
  variant_id: string;
  vote: Vote | "undo" | "comment";
  comment: string | null;
  ts: string;
};

export const fetchVotes = async (): Promise<VoteRecord[]> => {
  const res = await fetch("/__lab/votes", { cache: "no-store" });
  if (!res.ok) throw new Error(`GET /__lab/votes: ${res.status}`);
  return res.json();
};

export const postVote = async (
  record: Omit<VoteRecord, "ts">,
): Promise<VoteRecord> => {
  const res = await fetch("/__lab/votes", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(record),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(body.error ?? `POST /__lab/votes: ${res.status}`);
  return body as VoteRecord;
};

/** Stan po odtworzeniu dziennika: ostatni głos na element, z uwzględnieniem cofnięć. */
export const effectiveVotes = (records: VoteRecord[], round: string, voter: string) => {
  const votes = new Map<string, Vote>();
  const comments = new Map<string, string[]>();
  for (const r of records) {
    if (r.round !== round || r.voter !== voter) continue;
    if (r.vote === "undo") votes.delete(r.variant_id);
    else if (r.vote === "comment") {
      if (r.comment) comments.set(r.variant_id, [...(comments.get(r.variant_id) ?? []), r.comment]);
    } else votes.set(r.variant_id, r.vote);
  }
  return { votes, comments };
};

/** Stała, ale inna dla każdej osoby kolejność wariantów (wariant 0 ukryty w środku). */
export const seededShuffle = <T,>(items: T[], seedText: string): T[] => {
  let seed = 2166136261;
  for (const ch of seedText) seed = Math.imul(seed ^ ch.charCodeAt(0), 16777619);
  const random = () => {
    seed = Math.imul(seed ^ (seed >>> 15), 2246822507);
    seed = Math.imul(seed ^ (seed >>> 13), 3266489909);
    return ((seed ^= seed >>> 16) >>> 0) / 4294967296;
  };
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
};
