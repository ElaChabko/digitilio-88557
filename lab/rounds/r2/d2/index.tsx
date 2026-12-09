/**
 * d2 „Eksplorator” – runda 2, rodzina r1:d2 (Dziennik decyzji).
 * Jedna rzecz do zapamiętania: interaktywny eksplorator case study na pełnej płaszczyźnie
 * ultrafioletu (Facebook / Instagram × pięć etapów, prawdziwe wykresy). Reszta strony cicha.
 * Schibsted Grotesk, ostre płaszczyzny, pigułkowe przełączniki, akcent chartreuse tylko na fiolecie.
 */
import "@lab/kit/tailwind.css";
import "./style.css";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, FileText, Menu } from "lucide-react";
import { Bar, BarChart, Cell, LabelList, ResponsiveContainer, XAxis, YAxis } from "recharts";
import {
  about,
  benefits,
  brand,
  caseStudy,
  caseStudyHref,
  certificates,
  contact,
  cta,
  footer,
  forWhom,
  hero,
  languageLink,
  nav,
  openContact,
  photos,
  problem,
  process,
  references,
  services,
  stats,
} from "@lab/kit";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { afterColon, channelNames, cs, facts, num, pl, sentence, useFloatingCta, usePrefersDark, type Channel } from "./data";

/* ------------------------------------------------------------------ */
/* Kolory wykresów na płaszczyźnie fioletu                              */
/* ------------------------------------------------------------------ */

const plot = (dark: boolean) =>
  dark
    ? { hi: "#D8F45B", lo: "#8F78E8", tick: "#C9B6FF", label: "#F4F0FF" }
    : { hi: "#D8F45B", lo: "#A891FA", tick: "#DCD0FF", label: "#FFFFFF" };

const enDash = (t: string) => t.replace(/(\d)-(\d)/g, "$1–$2");
const [titleLead, titleRest] = (() => {
  const i = caseStudy.title.indexOf(". ");
  return i === -1 ? [caseStudy.title, ""] : [caseStudy.title.slice(0, i + 1), caseStudy.title.slice(i + 2)];
})();

/* ------------------------------------------------------------------ */
/* Drobne elementy                                                      */
/* ------------------------------------------------------------------ */

function Cta({ label, tone = "ink" }: { label: string; tone?: "ink" | "lime" }) {
  return (
    <button type="button" className={`d2-btn d2-btn--${tone}`} onClick={openContact}>
      {label}
    </button>
  );
}

function Logo() {
  return (
    <a href="#top" className="d2-logo" aria-label="Digitilio – początek strony">
      <img src={brand.logoNav} alt="" width={36} height={36} />
      <span>{brand.name}</span>
    </a>
  );
}

function Figures({ items }: { items: { value: string; label: string }[] }) {
  return (
    <dl className="d2-figs">
      {items.map((s) => (
        <div key={s.label}>
          <dd>{enDash(s.value)}</dd>
          <dt>{s.label}</dt>
        </div>
      ))}
    </dl>
  );
}

function SrTable({ caption, rows }: { caption: string; rows: [string, string][] }) {
  return (
    <table className="d2-sr">
      <caption>{caption}</caption>
      <tbody>
        {rows.map(([k, v]) => (
          <tr key={k}>
            <th scope="row">{k}</th>
            <td>{v}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/* ------------------------------------------------------------------ */
/* Wykresy etapów                                                       */
/* ------------------------------------------------------------------ */

function Plot({
  caption,
  children,
  sr,
  dir = "up",
  after,
}: {
  caption: string;
  children: ReactNode;
  sr: ReactNode;
  dir?: "up" | "right";
  after?: ReactNode;
}) {
  return (
    <figure className="d2-plot">
      <figcaption className="d2-plot__cap">{caption}</figcaption>
      <div className={`d2-plot__area d2-plot__area--${dir}`} aria-hidden="true">
        {children}
      </div>
      {after}
      {sr}
    </figure>
  );
}

/** Animacja słupków jest w CSS (rośnięcie od osi), recharts rysuje od razu – stabilnie i bez rAF. */
function useChartAnim() {
  return { isAnimationActive: false };
}

function StartChart() {
  const c = plot(usePrefersDark());
  const anim = useChartAnim();
  const items = cs.start.stats!.slice(1).map((s) => ({ name: s.label, value: num(s.value), text: s.value }));
  return (
    <Plot
      caption="Pierwszy, niepełny miesiąc"
      dir="right"
      sr={<SrTable caption="Pierwszy miesiąc kampanii" rows={cs.start.stats!.map((s) => [s.label, s.value])} />}
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={items} layout="vertical" margin={{ top: 8, right: 64, bottom: 8, left: 0 }} barCategoryGap={22}>
          <XAxis type="number" hide domain={[0, 800]} />
          <YAxis type="category" dataKey="name" width={132} axisLine={false} tickLine={false} tick={{ fill: c.tick, fontSize: 14 }} />
          <Bar dataKey="value" radius={[0, 6, 6, 0]} barSize={40} {...anim}>
            {items.map((d, i) => (
              <Cell key={d.name} fill={i === 0 ? c.hi : c.lo} />
            ))}
            <LabelList dataKey="text" position="right" fill={c.label} className="d2-plot__label" />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </Plot>
  );
}

function D1Chart() {
  const c = plot(usePrefersDark());
  const anim = useChartAnim();
  const [booksy, msg] = cs.d1.stats!.slice(1);
  const [lo, hi] = enDash(msg.value).replace(" zł", "").split("–").map(num);
  const data = [
    { name: "Booksy", base: num(booksy.value), span: 0, text: booksy.value.replace(" zł", "") },
    { name: "Messenger / WhatsApp", base: lo, span: Math.round((hi - lo) * 100) / 100, text: enDash(msg.value).replace(" zł", "") },
  ];
  return (
    <Plot
      caption="Koszt kliknięcia w lutym, zł"
      dir="right"
      sr={<SrTable caption="Koszt kliknięcia w lutym" rows={[[booksy.label, booksy.value], [msg.label, enDash(msg.value)]]} />}
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ top: 8, right: 88, bottom: 8, left: 0 }} barCategoryGap={22}>
          <XAxis type="number" hide domain={[0, 0.8]} />
          <YAxis type="category" dataKey="name" width={132} axisLine={false} tickLine={false} tick={{ fill: c.tick, fontSize: 14 }} />
          <Bar dataKey="base" stackId="a" fill={c.lo} barSize={40} {...anim} />
          <Bar dataKey="span" stackId="a" fill={c.hi} radius={[0, 6, 6, 0]} barSize={40} {...anim}>
            <LabelList dataKey="text" position="right" fill={c.label} className="d2-plot__label" />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </Plot>
  );
}

function VisitsChart({ channel }: { channel: Channel }) {
  const c = plot(usePrefersDark());
  const anim = useChartAnim();
  const data = [
    { m: "czerwiec", visits: facts.june[channel].visits, cost: facts.june[channel].cost, approx: true },
    { m: "lipiec", visits: facts.july[channel].visits, cost: facts.july[channel].cost, approx: false },
  ].map((d) => ({ ...d, label: `${pl(d.visits)}` }));
  return (
    <Plot
      caption={`${channel}: odwiedziny z reklam przy budżecie ok. 500 zł`}
      sr={
        <SrTable
          caption={`${channel}: odwiedziny i koszt za odwiedziny`}
          rows={data.map((d) => [d.m, `${pl(d.visits)} odwiedzin, ${d.approx ? "około " : ""}${pl(d.cost, 2)} zł za odwiedziny`])}
        />
      }
      after={
      <ul className="d2-plot__costs">
          {data.map((d) => (
            <li key={d.m}>
              {d.approx ? "ok. " : ""}
              {pl(d.cost, 2)} zł <span>za odwiedziny</span>
            </li>
          ))}
        </ul>
      }
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 32, right: 8, bottom: 4, left: 8 }} barCategoryGap="28%">
          <XAxis dataKey="m" axisLine={false} tickLine={false} tick={{ fill: c.tick, fontSize: 14 }} />
          <YAxis hide domain={[0, 2000]} />
          <Bar dataKey="visits" radius={[6, 6, 0, 0]} barSize={64} {...anim}>
            {data.map((d) => (
              <Cell key={d.m} fill={d.m === "lipiec" ? c.hi : c.lo} />
            ))}
            <LabelList dataKey="label" position="top" fill={c.label} className="d2-plot__label" />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </Plot>
  );
}

function FollowersChart({ channel }: { channel: Channel }) {
  const c = plot(usePrefersDark());
  const anim = useChartAnim();
  const f = facts.followers[channel];
  const [fromLabel, toLabel] = f.period.split(" → ");
  const data = [
    { m: fromLabel, v: f.from, label: pl(f.from) },
    { m: toLabel, v: f.to, label: pl(f.to) },
  ];
  return (
    <Plot
      caption={`${channel}: obserwujący`}
      sr={<SrTable caption={`${channel}: obserwujący`} rows={data.map((d) => [d.m, d.label])} />}
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 32, right: 8, bottom: 4, left: 8 }} barCategoryGap="28%">
          <XAxis dataKey="m" axisLine={false} tickLine={false} tick={{ fill: c.tick, fontSize: 14 }} />
          <YAxis hide domain={[0, 2000]} />
          <Bar dataKey="v" radius={[6, 6, 0, 0]} barSize={64} {...anim}>
            {data.map((d, i) => (
              <Cell key={d.m} fill={i === 1 ? c.hi : c.lo} />
            ))}
            <LabelList dataKey="label" position="top" fill={c.label} className="d2-plot__label" />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </Plot>
  );
}

function Locality({ channel }: { channel: Channel }) {
  const l = facts.locality[channel];
  const reduce = useReducedMotion();
  const rows = [
    { label: "odbiorców z Polski", v: l.poland },
    { label: "odbiorców ze Zgorzelca", v: l.town },
  ];
  return (
    <div className="d2-local">
      <p className="d2-local__cap">{channel}: struktura odbiorców w lipcu</p>
      <ul>
        {rows.map((r) => (
          <li key={r.label}>
            <span className="d2-local__val">{pl(r.v, 1)}%</span>
            <span className="d2-local__label">{r.label}</span>
            <span className="d2-local__track" aria-hidden="true">
              <motion.span
                initial={reduce ? false : { width: 0 }}
                animate={{ width: `${r.v}%` }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Eksplorator                                                          */
/* ------------------------------------------------------------------ */

const stages = [
  { id: "start", tab: cs.start.eyebrow ?? "Punkt wyjścia", perChannel: false },
  { id: "d1", tab: "Decyzja 1", perChannel: false },
  { id: "d2", tab: "Decyzja 2", perChannel: false },
  { id: "d3", tab: "Decyzja 3", perChannel: true },
  { id: "result", tab: cs.growth.eyebrow ?? "Rezultat", perChannel: true },
] as const;
type StageId = (typeof stages)[number]["id"];

function Stage({ id, channel }: { id: StageId; channel: Channel }) {
  const chIndex = channelNames.indexOf(channel);
  switch (id) {
    case "start":
      return (
        <div className="d2-stage">
          <div className="d2-stage__copy">
            <h3>{cs.start.title}</h3>
            <p>{cs.start.paragraphs[2]}</p>
            <p className="d2-stage__big">
              <span>{cs.start.stats![0].value}</span> {cs.start.stats![0].label}
            </p>
            <p className="d2-stage__small">{cs.start.paragraphs[3].split(". ")[1]}</p>
          </div>
          <StartChart />
        </div>
      );
    case "d1":
      return (
        <div className="d2-stage">
          <div className="d2-stage__copy">
            <h3>{sentence(afterColon(cs.d1.title))}</h3>
            <ol className="d2-flow" aria-label="Struktura kampanii">
              {cs.d1.flow!.map((f) => (
                <li key={f.label}>{f.label}</li>
              ))}
            </ol>
            <p className="d2-stage__big">
              <span>{cs.d1.stats![0].value}</span> {cs.d1.stats![0].label} w lutym
            </p>
            <p className="d2-verdict">{cs.d1.statement}</p>
          </div>
          <D1Chart />
        </div>
      );
    case "d2":
      return (
        <div className="d2-stage d2-stage--text">
          <div className="d2-stage__copy">
            <h3>{sentence(afterColon(cs.d2.title))}</h3>
            <p>{cs.d2.paragraphs[0]}</p>
            <p>{cs.d2.paragraphs[2]}</p>
          </div>
          <p className="d2-verdict d2-verdict--xl">{cs.d2.paragraphs[1]}</p>
        </div>
      );
    case "d3":
      return (
        <div className="d2-stage">
          <div className="d2-stage__copy">
            <h3>{sentence(afterColon(cs.d3.title))}</h3>
            <p>{cs.d3.intro[0]}</p>
            <p className="d2-stage__big">
              <span>{cs.d3.items[chIndex].primaryValue}</span> {cs.d3.items[chIndex].primaryLabel} w lipcu, po{" "}
              {cs.d3.items[chIndex].secondaryValue}
            </p>
            <p>
              {cs.d3.paragraphs[2]} {cs.d3.paragraphs[3]}
            </p>
            <p className="d2-verdict">{cs.d3.statement}</p>
          </div>
          <div className="d2-stage__side">
            <VisitsChart channel={channel} />
            <p className="d2-source">Czerwiec: {facts.june.sentence}</p>
          </div>
        </div>
      );
    case "result":
      return (
        <div className="d2-stage">
          <div className="d2-stage__copy">
            <h3>{sentence(afterColon(cs.growth.title))}</h3>
            <p>{channel === "Facebook" ? cs.growth.paragraphs[0].split(". ").slice(0, 2).join(". ") + "." : cs.growth.paragraphs[1]}</p>
            {channel === "Instagram" && (
              <div className="d2-spot">
                <p className="d2-spot__value">
                  <span>{cs.spotlight.value}</span> {cs.spotlight.label}
                </p>
                <Figures items={cs.spotlight.stats} />
                <p className="d2-verdict">{cs.spotlight.statement}</p>
              </div>
            )}
            <p className="d2-role">
              <strong>{cs.channels.title}</strong> {cs.channels.channels[chIndex].description}
            </p>
          </div>
          <div className="d2-stage__side">
            <FollowersChart channel={channel} />
            <Locality channel={channel} />
          </div>
        </div>
      );
  }
}

function Explorer() {
  const [stage, setStage] = useState<StageId>("start");
  const [channel, setChannel] = useState<Channel>("Facebook");
  const reduce = useReducedMotion();
  const i = stages.findIndex((s) => s.id === stage);
  const current = stages[i];

  return (
    <section className="d2-explorer" id="case-study" aria-labelledby="d2-ex-title">
      <div className="d2-wrap">
        <header className="d2-explorer__head">
          <p className="d2-kicker">Case study, {caseStudy.period.replace(" - ", " – ")}</p>
          <h2 id="d2-ex-title" className="d2-explorer__title">
            {titleLead}
          </h2>
          <p className="d2-explorer__sub">{titleRest}</p>
        </header>

        <Tabs value={stage} onValueChange={(v) => setStage(v as StageId)} className="d2-ex">
          <div className="d2-ex__controls">
            <div className="d2-ex__channel">
              <span id="d2-ch-label" className="d2-ex__label">
                Kanał
              </span>
              <ToggleGroup
                type="single"
                value={channel}
                onValueChange={(v) => v && setChannel(v as Channel)}
                aria-labelledby="d2-ch-label"
                className="d2-toggle"
              >
                {channelNames.map((n) => (
                  <ToggleGroupItem key={n} value={n} className="d2-toggle__item">
                    {n}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
              <span className="d2-ex__scope" aria-live="polite">
                {current.perChannel ? `dane: ${channel}` : "dane łączne dla obu kanałów"}
              </span>
            </div>

            <TabsList className="d2-steps" aria-label="Etapy case study">
              {stages.map((s, n) => (
                <TabsTrigger key={s.id} value={s.id} className="d2-step" data-past={n < i || undefined}>
                  <span className="d2-step__dot" aria-hidden="true" />
                  <span className="d2-step__name">{s.tab}</span>
                </TabsTrigger>
              ))}
            </TabsList>
            <div className="d2-progress" aria-hidden="true">
              <motion.span
                initial={false}
                animate={{ scaleX: (i + 1) / stages.length }}
                transition={{ duration: reduce ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </div>

          {stages.map((s) => (
            <TabsContent key={s.id} value={s.id} className="d2-ex__panel">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`${s.id}-${s.perChannel ? channel : "all"}`}
                  initial={reduce ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Stage id={s.id} channel={channel} />
                </motion.div>
              </AnimatePresence>
            </TabsContent>
          ))}

          <div className="d2-ex__nav">
            <button
              type="button"
              className="d2-ex__step-btn"
              onClick={() => setStage(stages[i - 1].id)}
              disabled={i === 0}
            >
              <ArrowLeft aria-hidden="true" />
              Wstecz
            </button>
            <span className="d2-ex__count" aria-hidden="true">
              {i + 1} / {stages.length}
            </span>
            {i < stages.length - 1 ? (
              <button type="button" className="d2-ex__step-btn d2-ex__step-btn--next" onClick={() => setStage(stages[i + 1].id)}>
                Dalej: {stages[i + 1].tab.toLowerCase()}
                <ArrowRight aria-hidden="true" />
              </button>
            ) : (
              <button type="button" className="d2-ex__step-btn" onClick={() => setStage(stages[0].id)}>
                Od początku
              </button>
            )}
          </div>
        </Tabs>

        <footer className="d2-explorer__foot">
          <div className="d2-note">
            <p className="d2-note__title">{cs.note.eyebrow}</p>
            <p>{cs.note.paragraphs[0]}</p>
          </div>
          <div className="d2-explorer__end">
            <p>{cs.finale.ctaText}</p>
            <div className="d2-explorer__actions">
              <Cta label={cs.finale.ctaButton ?? cta.primaryAlt} tone="lime" />
              <a href={caseStudyHref} className="d2-link d2-link--on-violet">
                Przeczytaj całe case study
              </a>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Referencje                                                           */
/* ------------------------------------------------------------------ */

function References() {
  return (
    <section className="d2-section d2-refs" aria-labelledby="d2-refs-title">
      <div className="d2-wrap">
        <h2 id="d2-refs-title" className="d2-label">
          Referencje
        </h2>
        <ul className="d2-refs__list">
          {references.map((r) => (
            <li key={r.id} className="d2-ref">
              <span className="d2-ref__logo">
                <img src={r.logo} alt={r.company} loading="lazy" />
              </span>
              <blockquote>
                <p>„{r.quote}”</p>
              </blockquote>
              <p className="d2-ref__who">
                <strong>{r.author}</strong>
                <span>{r.position}</span>
              </p>
              <Dialog>
                <DialogTrigger className="d2-ref__letter">
                  <FileText aria-hidden="true" />
                  List referencyjny
                </DialogTrigger>
                <DialogContent className="d2-dialog">
                  <DialogTitle className="d2-dialog__title">Referencje: {r.company}</DialogTitle>
                  <DialogDescription className="d2-dialog__desc">
                    {r.author}, {r.position}
                  </DialogDescription>
                  <div className="d2-dialog__scroll">
                    <img src={r.letterImage} alt={`List referencyjny od ${r.company}`} />
                  </div>
                  <a href={r.letterPdf} className="d2-link">
                    Pobierz PDF
                  </a>
                </DialogContent>
              </Dialog>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Nagłówek                                                             */
/* ------------------------------------------------------------------ */

function Header({ ctaOn }: { ctaOn: boolean }) {
  return (
    <header className="d2-header">
      <div className="d2-wrap d2-header__in">
        <Logo />
        <nav aria-label="Główna" className="d2-nav">
          {nav.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
          <a href={languageLink.href} lang="en" aria-label="English version">
            {languageLink.label}
          </a>
        </nav>
        <button
          type="button"
          className="d2-btn d2-btn--ink d2-btn--small d2-header__cta"
          data-off={!ctaOn || undefined}
          tabIndex={ctaOn ? undefined : -1}
          onClick={openContact}
        >
          {cta.nav}
        </button>
        <Sheet>
          <SheetTrigger className="d2-burger" aria-label="Menu">
            <Menu aria-hidden="true" />
          </SheetTrigger>
          <SheetContent side="right" className="d2-sheet">
            <SheetTitle className="d2-sheet__title">Menu</SheetTitle>
            <nav aria-label="Menu mobilne" className="d2-sheet__nav">
              {nav.map((n) => (
                <SheetClose asChild key={n.href}>
                  <a href={n.href}>{n.label}</a>
                </SheetClose>
              ))}
              <a href={languageLink.href} lang="en">
                English
              </a>
            </nav>
            <Cta label={cta.nav} />
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Strona                                                               */
/* ------------------------------------------------------------------ */

export default function Eksplorator() {
  const headerCta = useFloatingCta(null, ["d2-contact", "d2-footer"]);
  const [firstAbout, ...restAbout] = about.paragraphs;
  const [nameLead, nameRest] = firstAbout.split(brand.person);

  return (
    <div className="d2" id="top">
      <a href="#main" className="d2-skip">
        Przejdź do treści
      </a>
      <Header ctaOn={headerCta} />

      <main id="main">
        {/* HERO */}
        <section className="d2-hero" id="d2-hero" aria-labelledby="d2-hero-title">
          <div className="d2-wrap d2-hero__grid">
            <div className="d2-hero__copy">
              <h1 id="d2-hero-title">
                <span className="d2-hero__lead">{hero.titleLead}</span> <span>{hero.titleAccent}</span>
              </h1>
              <div className="d2-hero__cta">
                <Cta label={hero.cta} />
                <span>{hero.note}</span>
              </div>
            </div>
            <div className="d2-hero__photo">
              <img
                src={photos.portrait.src}
                alt={photos.portrait.alt}
                width={photos.portrait.width}
                height={photos.portrait.height}
              />
            </div>
          </div>
        </section>

        <References />

        <Explorer />

        {/* O MNIE + LICZBY */}
        <section className="d2-section d2-about" id="o-mnie" aria-labelledby="d2-about-title">
          <div className="d2-wrap">
            <dl className="d2-stats">
              {stats.map((s) => (
                <div key={s.label}>
                  <dd>{s.value}</dd>
                  <dt>
                    {s.label}
                    <span>{s.hint}</span>
                  </dt>
                </div>
              ))}
            </dl>
            <div className="d2-about__grid">
              <img
                className="d2-about__photo"
                src={photos.about.src}
                alt={photos.about.alt}
                width={photos.about.width}
                height={photos.about.height}
                loading="lazy"
              />
              <div className="d2-about__copy">
                <h2 id="d2-about-title" className="d2-h2">
                  {about.title}
                </h2>
                <p className="d2-lede">{hero.lede}</p>
                <p>
                  {nameLead}
                  <strong>{brand.person}</strong>
                  {nameRest}
                </p>
                <p>{restAbout[1]}</p>
                <p className="d2-statement">{about.statement}</p>
                <Cta label={about.cta} />
              </div>
            </div>
          </div>
        </section>

        {/* PROBLEM */}
        <section className="d2-section d2-section--tint" aria-labelledby="d2-problem-title">
          <div className="d2-wrap d2-split">
            <div>
              <p className="d2-label">{problem.eyebrow}</p>
              <h2 id="d2-problem-title" className="d2-h2">
                {problem.title}
              </h2>
            </div>
            <ul className="d2-list">
              {problem.items.map((p) => (
                <li key={p.number}>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* USŁUGI */}
        <section className="d2-section" id="uslugi" aria-labelledby="d2-services-title">
          <div className="d2-wrap d2-split">
            <div>
              <p className="d2-label">{services.eyebrow}</p>
              <h2 id="d2-services-title" className="d2-h2">
                {services.title}
              </h2>
              <p className="d2-lede">{services.lede}</p>
            </div>
            <div>
              <ul className="d2-list">
                {services.items.map((s) => (
                  <li key={s.number}>
                    <h3>{s.title}</h3>
                    <p>{s.description}</p>
                  </li>
                ))}
              </ul>
              <p className="d2-statement d2-statement--small">{services.closing}</p>
            </div>
          </div>
        </section>

        {/* PROCES */}
        <section className="d2-section d2-section--tint" id="jak-pracuje" aria-labelledby="d2-process-title">
          <div className="d2-wrap">
            <div className="d2-process__head">
              <p className="d2-label">{process.eyebrow}</p>
              <h2 id="d2-process-title" className="d2-h2">
                {process.title}
              </h2>
              <p className="d2-lede">{process.lede}</p>
            </div>
            <ol className="d2-process">
              {process.steps.map((s) => (
                <li key={s.number}>
                  <span className="d2-process__num" aria-hidden="true">
                    {s.number}
                  </span>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                </li>
              ))}
            </ol>
            <p className="d2-statement">{process.closing}</p>
          </div>
        </section>

        {/* DLA KOGO + CO ZYSKUJESZ */}
        <section className="d2-section" aria-labelledby="d2-fit-title">
          <div className="d2-wrap d2-split">
            <div>
              <p className="d2-label">{forWhom.eyebrow}</p>
              <h2 id="d2-fit-title" className="d2-h2">
                {forWhom.title}
              </h2>
              <p className="d2-lede">{forWhom.lede}</p>
            </div>
            <div>
              <ul className="d2-list d2-list--tight">
                {forWhom.situations.map((s) => (
                  <li key={s.title}>
                    <h3>{s.title}</h3>
                    <p>{s.description}</p>
                  </li>
                ))}
              </ul>
              <div className="d2-gain">
                <h3 className="d2-gain__title">{benefits.title}</h3>
                <dl>
                  {benefits.items.map((b) => (
                    <div key={b.title}>
                      <dt>{b.title}</dt>
                      <dd>{b.description}</dd>
                    </div>
                  ))}
                </dl>
                <p className="d2-statement d2-statement--small">{benefits.closing}</p>
              </div>
            </div>
          </div>
        </section>

        {/* KONTAKT */}
        <section className="d2-contact" id="d2-contact" aria-labelledby="d2-contact-title">
          <div className="d2-wrap d2-contact__in">
            <p className="d2-kicker">{contact.eyebrow}</p>
            <h2 id="d2-contact-title">{contact.title}</h2>
            <p className="d2-contact__lede">{contact.lede}</p>
            <div className="d2-contact__cta">
              <Cta label={contact.cta} tone="lime" />
              <span>{contact.note}</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="d2-footer" id="d2-footer">
        <div className="d2-wrap">
          <div className="d2-footer__grid">
            <div className="d2-footer__brand">
              <Logo />
              <p>
                {brand.person}, {brand.role}
              </p>
              <a href={brand.linkedin} className="d2-link">
                LinkedIn
              </a>
            </div>
            <div>
              <h2 className="d2-footer__h">{certificates.title}</h2>
              <ul className="d2-footer__certs">
                {certificates.items.map((c) => (
                  <li key={c.label}>
                    <a href={c.href}>{c.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="d2-badges">
              {certificates.badges.map((b) => (
                <img key={b.alt} src={b.src} alt={b.alt} width={72} height={72} loading="lazy" />
              ))}
            </div>
          </div>
          <div className="d2-footer__bottom">
            <p>{footer.copyright}</p>
            <ul>
              {footer.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </footer>

    </div>
  );
}
