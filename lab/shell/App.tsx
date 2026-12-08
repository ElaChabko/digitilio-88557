import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { questionsFor, rounds, variantsFor, type Question, type Variant } from "./registry";
import {
  effectiveVotes,
  fetchVotes,
  postVote,
  seededShuffle,
  type Vote,
  type VoteRecord,
} from "./votes";

const VOTERS = ["Marek", "Ela"] as const;

type Item =
  | { kind: "variant"; key: string; variant: Variant }
  | { kind: "question"; key: string; question: Question };

type Reveal = { variant: Variant; vote: Vote };

const VOTE_LABEL: Record<Vote, string> = { yes: "Tak", no: "Nie", skip: "Pominięty" };
const roundLabel = (round: string) => `Runda ${round.replace(/^r/, "")}`;

export function App() {
  const [voter, setVoter] = useState<string | null>(null);
  const [round, setRound] = useState(() => rounds[rounds.length - 1] ?? "r1");
  const [records, setRecords] = useState<VoteRecord[] | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    fetchVotes()
      .then(setRecords)
      .catch((e) => setLoadError(String(e.message ?? e)));
  }, []);

  if (loadError) {
    return (
      <main className="lab-center">
        <div className="lab-card">
          <h1>Nie mogę odczytać głosów</h1>
          <p>{loadError}</p>
          <p>Laboratorium działa tylko w trybie deweloperskim: uruchom <code>npm run dev</code>.</p>
        </div>
      </main>
    );
  }

  if (!records) return <main className="lab-center lab-muted">Wczytuję…</main>;

  if (!voter) {
    return (
      <VoterPicker
        records={records}
        round={round}
        onRound={setRound}
        onPick={(name) => {
          localStorage.setItem("lab.voter", name);
          setVoter(name);
        }}
      />
    );
  }

  return (
    <Session
      key={`${round}:${voter}`}
      round={round}
      voter={voter}
      records={records}
      onRecord={(r) => setRecords((prev) => [...(prev ?? []), r])}
      onExit={() => setVoter(null)}
    />
  );
}

/* ------------------------------------------------------------------ */

function useItems(round: string, voter: string): Item[] {
  return useMemo(() => {
    const variants = seededShuffle(variantsFor(round), `${voter}:${round}`).map<Item>((variant) => ({
      kind: "variant",
      key: variant.id,
      variant,
    }));
    const questions = questionsFor(round).map<Item>((question) => ({
      kind: "question",
      key: `q:${question.id}`,
      question,
    }));
    return [...variants, ...questions];
  }, [round, voter]);
}

function VoterPicker({
  records,
  round,
  onRound,
  onPick,
}: {
  records: VoteRecord[];
  round: string;
  onRound: (r: string) => void;
  onPick: (name: string) => void;
}) {
  const last = localStorage.getItem("lab.voter");
  const total = variantsFor(round).length + questionsFor(round).length;

  return (
    <main className="lab-center">
      <div className="lab-card lab-picker">
        <p className="lab-eyebrow">Design lab · Digitilio</p>
        <h1>Kto głosuje?</h1>
        <p className="lab-muted">
          Głosy każdej osoby zapisują się osobno. Wariantów nie widać po nazwach – kierunek i autora
          pokażę dopiero po Twoim głosie.
        </p>

        {rounds.length > 1 && (
          <div className="lab-rounds" role="radiogroup" aria-label="Runda">
            {rounds.map((r) => (
              <button
                key={r}
                type="button"
                role="radio"
                aria-checked={r === round}
                className={r === round ? "is-on" : ""}
                onClick={() => onRound(r)}
              >
                {roundLabel(r)}
              </button>
            ))}
          </div>
        )}

        <div className="lab-voters">
          {VOTERS.map((name) => {
            const done = effectiveVotes(records, round, name).votes.size;
            return (
              <button
                key={name}
                type="button"
                className={`lab-voter${name === last ? " is-last" : ""}`}
                onClick={() => onPick(name)}
                autoFocus={name === last}
              >
                <span className="lab-voter-name">{name}</span>
                <span className="lab-voter-progress">
                  {done === 0 ? "nie zaczęto" : done >= total ? "gotowe" : `${done} / ${total}`}
                </span>
              </button>
            );
          })}
        </div>

        <dl className="lab-keys">
          <div><dt>←</dt><dd>nie</dd></div>
          <div><dt>→</dt><dd>tak</dd></div>
          <div><dt>↓</dt><dd>pomiń</dd></div>
          <div><dt>⌫</dt><dd>cofnij</dd></div>
          <div><dt>K</dt><dd>komentarz</dd></div>
          <div><dt>M</dt><dd>widok telefonu</dd></div>
        </dl>
        <p className="lab-muted lab-small">
          {roundLabel(round)}: {variantsFor(round).length} wariantów i {questionsFor(round).length} pytań.
          Stronę wariantu przewijasz myszą lub gładzikiem.
        </p>
      </div>
    </main>
  );
}

/* ------------------------------------------------------------------ */

function Session({
  round,
  voter,
  records,
  onRecord,
  onExit,
}: {
  round: string;
  voter: string;
  records: VoteRecord[];
  onRecord: (r: VoteRecord) => void;
  onExit: () => void;
}) {
  const items = useItems(round, voter);
  const { votes, comments } = useMemo(() => effectiveVotes(records, round, voter), [records, round, voter]);
  const current = items.findIndex((item) => !votes.has(item.key));
  const item = current === -1 ? null : items[current];

  const variantCount = items.filter((i) => i.kind === "variant").length;
  const questionCount = items.length - variantCount;

  const [busy, setBusy] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [commentOpen, setCommentOpen] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [mobile, setMobile] = useState(false);
  const [reveal, setReveal] = useState<Reveal | null>(null);
  const [flash, setFlash] = useState<string | null>(null);
  const revealTimer = useRef(0);
  const flashTimer = useRef(0);

  const send = useCallback(
    async (record: Omit<VoteRecord, "ts">) => {
      setBusy(true);
      setSaveError(null);
      try {
        const saved = await postVote(record);
        onRecord(saved);
        return true;
      } catch (e) {
        setSaveError(`Nie zapisało się: ${String((e as Error).message ?? e)}`);
        return false;
      } finally {
        setBusy(false);
      }
    },
    [onRecord],
  );

  const showFlash = (text: string) => {
    setFlash(text);
    window.clearTimeout(flashTimer.current);
    flashTimer.current = window.setTimeout(() => setFlash(null), 1800);
  };

  const cast = useCallback(
    async (vote: Vote) => {
      if (!item || busy) return;
      const ok = await send({ round, voter, variant_id: item.key, vote, comment: null });
      if (ok && item.kind === "variant") {
        setReveal({ variant: item.variant, vote });
        window.clearTimeout(revealTimer.current);
        revealTimer.current = window.setTimeout(() => setReveal(null), 8000);
      }
    },
    [item, busy, send, round, voter],
  );

  const undo = useCallback(async () => {
    if (busy) return;
    const target = current === -1 ? items.length - 1 : current - 1;
    if (target < 0 || !votes.has(items[target].key)) return;
    const ok = await send({ round, voter, variant_id: items[target].key, vote: "undo", comment: null });
    if (ok) {
      setReveal(null);
      showFlash("Cofnięto ostatni głos");
    }
  }, [busy, current, items, votes, send, round, voter]);

  const saveComment = useCallback(async () => {
    const text = commentText.trim();
    if (!item || !text) {
      setCommentOpen(false);
      return;
    }
    const ok = await send({ round, voter, variant_id: item.key, vote: "comment", comment: text });
    if (ok) {
      setCommentText("");
      setCommentOpen(false);
      showFlash("Komentarz zapisany");
    }
  }, [commentText, item, send, round, voter]);

  const handleKey = useCallback(
    (key: string) => {
      if (commentOpen) return;
      if (key === "ArrowLeft") cast("no");
      else if (key === "ArrowRight") cast("yes");
      else if (key === "ArrowDown") cast("skip");
      else if (key === "Backspace") undo();
      else if ((key === "k" || key === "K") && item) setCommentOpen(true);
      else if ((key === "m" || key === "M") && item?.kind === "variant") setMobile((m) => !m);
    },
    [commentOpen, cast, undo, item],
  );

  // Klawisze w powłoce
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const el = event.target as HTMLElement;
      if (["INPUT", "TEXTAREA"].includes(el.tagName)) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (!["ArrowLeft", "ArrowRight", "ArrowDown", "Backspace", "k", "K", "m", "M"].includes(event.key)) return;
      event.preventDefault();
      handleKey(event.key);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [handleKey]);

  // Klawisze z ramki wariantu (gdy kursor jest w środku strony)
  const frameRefs = useRef(new Map<string, HTMLIFrameElement>());
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== location.origin || event.data?.type !== "lab-key") return;
      const visible = item?.kind === "variant" ? frameRefs.current.get(item.key) : null;
      if (!visible || event.source !== visible.contentWindow) return;
      handleKey(event.data.key);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [handleKey, item]);

  // Ramki: bieżący wariant + następny ładowany w tle
  const frames = useMemo(() => {
    if (current === -1) return [];
    return items.slice(current, current + 2).filter((i): i is Extract<Item, { kind: "variant" }> => i.kind === "variant");
  }, [items, current]);

  const position =
    item?.kind === "variant"
      ? `${current + 1} / ${variantCount}`
      : item?.kind === "question"
        ? `Pytanie ${current - variantCount + 1} / ${questionCount}`
        : "Koniec";

  const progress = items.length ? (votes.size / items.length) * 100 : 0;
  const itemComments = item ? comments.get(item.key) ?? [] : [];

  return (
    <div className="lab-app">
      <header className="lab-top">
        <button type="button" className="lab-link" onClick={onExit}>
          ← {voter}
        </button>
        <span className="lab-top-round">{roundLabel(round)}</span>
        <strong className="lab-counter" aria-live="polite">{position}</strong>
        {item?.kind === "variant" && (
          <button
            type="button"
            className={`lab-toggle${mobile ? " is-on" : ""}`}
            aria-pressed={mobile}
            onClick={() => setMobile((m) => !m)}
            title="Widok telefonu, 390 px (M)"
          >
            Widok: {mobile ? "telefon 390 px" : "komputer"}
          </button>
        )}
        <div className="lab-progress" aria-hidden="true">
          <span style={{ width: `${progress}%` }} />
        </div>
      </header>

      <main className="lab-stage">
        {frames.map((frame) => (
          <div
            key={`${round}/${frame.key}`}
            className={`lab-frame-wrap${frame.key === item?.key ? " is-current" : ""}${mobile ? " is-mobile" : ""}`}
            aria-hidden={frame.key !== item?.key}
          >
            <iframe
              ref={(el) => {
                if (el) frameRefs.current.set(frame.key, el);
                else frameRefs.current.delete(frame.key);
              }}
              title={frame.key === item?.key ? `Wariant ${current + 1}` : "Następny wariant"}
              src={`/lab/frame.html?round=${round}&id=${encodeURIComponent(frame.key)}`}
              tabIndex={frame.key === item?.key ? 0 : -1}
            />
          </div>
        ))}

        {item?.kind === "question" && (
          <section className="lab-question" aria-live="polite">
            <p className="lab-eyebrow">
              Pytanie {current - variantCount + 1} z {questionCount}
            </p>
            <h1>{item.question.text}</h1>
            {item.question.hint && <p className="lab-muted">{item.question.hint}</p>}
          </section>
        )}

        {!item && <Summary items={items} votes={votes} comments={comments} onExit={onExit} />}
      </main>

      {item && (
        <footer className="lab-bar">
          <div className="lab-bar-main">
            <button type="button" className="lab-btn lab-no" onClick={() => cast("no")} disabled={busy}>
              <kbd>←</kbd> Nie
            </button>
            <button type="button" className="lab-btn lab-skip" onClick={() => cast("skip")} disabled={busy}>
              <kbd>↓</kbd> Pomiń
            </button>
            <button type="button" className="lab-btn lab-yes" onClick={() => cast("yes")} disabled={busy}>
              Tak <kbd>→</kbd>
            </button>
          </div>
          <div className="lab-bar-side">
            <button type="button" className="lab-btn lab-ghost" onClick={undo} disabled={busy || current === 0}>
              <kbd>⌫</kbd> Cofnij
            </button>
            <button type="button" className="lab-btn lab-ghost" onClick={() => setCommentOpen(true)}>
              <kbd>K</kbd> Komentarz{itemComments.length ? ` (${itemComments.length})` : ""}
            </button>
          </div>
        </footer>
      )}

      {commentOpen && item && (
        <form
          className="lab-comment"
          onSubmit={(e) => {
            e.preventDefault();
            saveComment();
          }}
        >
          <label htmlFor="lab-comment-input">
            Komentarz do {item.kind === "variant" ? "tego wariantu" : "tego pytania"}
          </label>
          <input
            id="lab-comment-input"
            autoFocus
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                e.preventDefault();
                setCommentOpen(false);
              }
            }}
            placeholder="Co działa, co nie? Enter zapisuje, Esc zamyka"
            maxLength={4000}
          />
        </form>
      )}

      {(reveal || flash || saveError) && (
        <div className="lab-toasts" aria-live="polite">
          {saveError && <div className="lab-toast is-error">{saveError}</div>}
          {flash && <div className="lab-toast">{flash}</div>}
          {reveal && (
            <div className="lab-toast lab-reveal">
              <span className={`lab-vote-tag is-${reveal.vote}`}>{VOTE_LABEL[reveal.vote]}</span>
              <div>
                <strong>{reveal.variant.name}</strong>
                <p>{reveal.variant.direction}</p>
                <p className="lab-small lab-muted-dark">
                  Projektant {reveal.variant.designer} · {reveal.variant.skills.join(" + ")}
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */

function Summary({
  items,
  votes,
  comments,
  onExit,
}: {
  items: Item[];
  votes: Map<string, Vote>;
  comments: Map<string, string[]>;
  onExit: () => void;
}) {
  const variantItems = items.filter((i): i is Extract<Item, { kind: "variant" }> => i.kind === "variant");
  const questionItems = items.filter((i): i is Extract<Item, { kind: "question" }> => i.kind === "question");

  return (
    <section className="lab-summary">
      <p className="lab-eyebrow">Gotowe</p>
      <h1>Dziękuję, wszystkie głosy są zapisane.</h1>
      <p className="lab-muted">
        Możesz wrócić i zmienić ostatni głos klawiszem ⌫. Wyniki obu osób: <code>npm run lab:votes</code>.
      </p>

      <h2>Warianty</h2>
      <ol className="lab-summary-list">
        {variantItems.map((i) => {
          const vote = votes.get(i.key);
          return (
            <li key={i.key}>
              <span className={`lab-vote-tag is-${vote}`}>{vote ? VOTE_LABEL[vote] : "–"}</span>
              <div>
                <strong>{i.variant.name}</strong>
                <p>{i.variant.direction}</p>
                <p className="lab-small lab-muted">
                  Projektant {i.variant.designer} · {i.variant.skills.join(" + ")}
                </p>
                {(comments.get(i.key) ?? []).map((c, n) => (
                  <p key={n} className="lab-small lab-comment-quote">„{c}”</p>
                ))}
              </div>
            </li>
          );
        })}
      </ol>

      {questionItems.length > 0 && (
        <>
          <h2>Pytania</h2>
          <ol className="lab-summary-list">
            {questionItems.map((i) => {
              const vote = votes.get(i.key);
              return (
                <li key={i.key}>
                  <span className={`lab-vote-tag is-${vote}`}>{vote ? VOTE_LABEL[vote] : "–"}</span>
                  <div>
                    <p>{i.question.text}</p>
                    {(comments.get(i.key) ?? []).map((c, n) => (
                      <p key={n} className="lab-small lab-comment-quote">„{c}”</p>
                    ))}
                  </div>
                </li>
              );
            })}
          </ol>
        </>
      )}

      <button type="button" className="lab-btn lab-ghost" onClick={onExit}>
        Zmień osobę
      </button>
    </section>
  );
}
