import { useRef, useState } from "react";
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
import type { CaseStudySection } from "@/content/caseStudies/types";
import { AreaSquares, CountDots, PairBars, ProcessLine, ShareRing, UnitDots } from "./art";
import { StickyCta, useReveal } from "./lib";
import "./style.css";

/* ---------------- Dane z case study (bez dopisywania liczb) ---------------- */
type Sec<T extends CaseStudySection["type"]> = Extract<CaseStudySection, { type: T }>;
const sections = caseStudy?.sections ?? [];
const growth = sections.find((s): s is Sec<"growth"> => s.type === "growth");
const comparison = sections.find((s): s is Sec<"comparison"> => s.type === "comparison");
const spotlight = sections.find((s): s is Sec<"spotlight"> => s.type === "spotlight");
const note = sections.find((s): s is Sec<"note"> => s.type === "note");
const toNum = (v: string) => Number(v.replace(/\s/g, ""));
const maxFollowers = growth ? Math.max(...growth.items.map((i) => toNum(i.to))) : 1;
const fbGrowth = growth?.items.find((i) => i.name === "Facebook");
const igGrowth = growth?.items.find((i) => i.name === "Instagram");
const fbCmp = comparison?.items.find((i) => i.name === "Facebook");
const igCmp = comparison?.items.find((i) => i.name === "Instagram");
const sumLine = comparison?.paragraphs.find((p) => p.includes("Łącznie"));
const shareLine = comparison?.paragraphs.find((p) => p.includes("%"));
const fbGrowthResult = caseStudy?.results.find((r) => r.value.includes("443"));

/** Procent z tekstu case study, np. „97,9% społeczności pochodziło z Polski”. */
const pctFrom = (texts: string[] | undefined, re: RegExp) => {
  const hit = texts?.join(" ").match(re);
  return hit ? { label: hit[1], value: Number(hit[1].replace(",", ".")) } : null;
};
const fbPoland = pctFrom(growth?.paragraphs, /(\d+,\d)%\s+społeczności\s+pochodziło\s+z\s+Polski/);
const igPoland = pctFrom(spotlight?.paragraphs, /(\d+,\d)%\s+odbiorców\s+Instagrama\s+pochodziło\s+z\s+Polski/);

const statCounts = stats.map((s) => Number.parseInt(s.value, 10));

export default function PlakatZDanymi() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [focus, setFocus] = useState<"all" | "fb" | "ig">("all");
  const root = useRef<HTMLDivElement>(null);
  useReveal(root);

  const toggle = (f: "fb" | "ig") => setFocus((cur) => (cur === f ? "all" : f));

  return (
    <div className="c3i" ref={root}>
      <a className="skip" href="#tresc">
        Przejdź do treści
      </a>

      <header className="nav">
        <div className="wrap nav-row">
          <a className="nav-logo" href="#top" aria-label="Digitilio – strona główna">
            <img src={brand.logoNav} alt="" width={40} height={40} />
            <span>{brand.name}</span>
          </a>
          <nav aria-label="Główna" className={menuOpen ? "nav-links is-open" : "nav-links"} id="c3-menu">
            {nav.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
            <a href={languageLink.href} lang="en">
              {languageLink.label}
            </a>
          </nav>
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={menuOpen}
            aria-controls="c3-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? "Zamknij" : "Menu"}
          </button>
          <button type="button" className="btn btn-vio nav-cta" onClick={openContact}>
            {cta.nav}
          </button>
        </div>
      </header>

      <main id="tresc">
        {/* ---------- HERO: obietnica + pierwsza infografika ---------- */}
        <section className="hero" id="top" aria-labelledby="c3-h1">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <h1 id="c3-h1">
                <span className="h1-lead">{hero.titleLead}</span>
                <span className="h1-main">{hero.titleAccent}</span>
              </h1>
              <div className="cta-row">
                <button type="button" className="btn btn-vio btn-lg" onClick={openContact} data-cta-start>
                  {hero.cta}
                </button>
                <p className="note">{hero.note}</p>
              </div>
            </div>
            {fbGrowth && (
              <figure className="hero-fig" data-reveal>
                <AreaSquares from={fbGrowth.from} to={fbGrowth.to} max={maxFollowers} tone="fb" />
                <figcaption>
                  <span className="fig-num">
                    {fbGrowth.from} → {fbGrowth.to}
                  </span>
                  <span>{fbGrowthResult?.label}, {fbGrowth.period}</span>
                </figcaption>
              </figure>
            )}
          </div>
        </section>

        {/* ---------- REFERENCJE ---------- */}
        <section className="refs" aria-labelledby="c3-refs">
          <div className="wrap">
            <h2 id="c3-refs" className="sec-label">
              Referencje
            </h2>
            <ul className="ref-list">
              {references.map((r) => (
                <li key={r.id} className="ref" data-reveal>
                  <img className="ref-logo" src={r.logo} alt={r.company} loading="lazy" />
                  <blockquote>
                    <p>„{r.quote}”</p>
                  </blockquote>
                  <p className="ref-who">
                    <strong>{r.author}</strong>, {r.position}
                  </p>
                  <a className="link" href={r.letterImage} target="_blank" rel="noreferrer">
                    Zobacz list referencyjny
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- CASE STUDY jako seria plansz z danymi ---------- */}
        {caseStudy && fbGrowth && igGrowth && (
          <section className="case" aria-labelledby="c3-case">
            <div className="wrap case-head">
              <p className="sec-label">Case study</p>
              <h2 id="c3-case" className="h2">
                {caseStudy.title}
              </h2>
              <p className="case-meta">
                {caseStudy.industry}
                <br />
                {caseStudy.period}
              </p>
            </div>

            {/* Plansza 1: pola kwadratów */}
            <div className="plate plate-lav">
              <div className="wrap">
                <h3 className="plate-h">Obserwujący, {fbGrowth.period}</h3>
                <div className="sq-pair">
                  {[fbGrowth, igGrowth].map((g) => (
                    <figure key={g.name} className="sq-fig" data-reveal>
                      <AreaSquares
                        from={g.from}
                        to={g.to}
                        max={maxFollowers}
                        tone={g.name === "Facebook" ? "fb" : "ig"}
                      />
                      <figcaption>
                        <span className="fig-name">{g.name}</span>
                        <span className="fig-num">
                          {g.from} → {g.to}
                        </span>
                      </figcaption>
                    </figure>
                  ))}
                </div>
                <p className="plate-key">
                  <span className="key key-from" aria-hidden="true" /> {fbGrowth.period.split("→")[0].trim()}
                  <span className="key key-to" aria-hidden="true" /> {fbGrowth.period.split("→")[1]?.trim()}
                  <span className="plate-note">Pola kwadratów są proporcjonalne do liczby obserwujących, jedna skala.</span>
                </p>
              </div>
            </div>

            {/* Plansza 2: porównanie kanałów w lipcu */}
            {fbCmp && igCmp && comparison && (
              <div className="plate plate-deep">
                <div className="wrap">
                  <h3 className="plate-h">{comparison.intro[comparison.intro.length - 1].replace(/:$/, "")}</h3>
                  <div className="cmp" data-reveal>
                    <div>
                      <p className="cmp-h">Odwiedziny strony / profilu</p>
                      <PairBars
                        unit=""
                        rows={[
                          { name: "Facebook", value: fbCmp.primaryValue, tone: "fb" },
                          { name: "Instagram", value: igCmp.primaryValue, tone: "ig" },
                        ]}
                      />
                    </div>
                    <div>
                      <p className="cmp-h">Koszt {fbCmp.secondaryLabel}</p>
                      <PairBars
                        unit=""
                        rows={[
                          { name: "Facebook", value: fbCmp.secondaryValue ?? "", tone: "fb" },
                          { name: "Instagram", value: igCmp.secondaryValue ?? "", tone: "ig" },
                        ]}
                      />
                    </div>
                  </div>
                  {comparison.statement && <p className="plate-statement">{comparison.statement}</p>}
                </div>
              </div>
            )}

            {/* Plansza 3: jedna kropka = jedna odwiedzina */}
            {fbCmp && igCmp && (
              <div className="plate plate-white">
                <div className="wrap unit-grid">
                  <div className="unit-copy">
                    <h3 className="plate-h">{sumLine}</h3>
                    <p className="unit-share">{shareLine}</p>
                    <div className="unit-toggles" role="group" aria-label="Wyróżnij kanał">
                      <button
                        type="button"
                        className="tg tg-fb"
                        aria-pressed={focus === "fb"}
                        onClick={() => toggle("fb")}
                      >
                        Facebook: {fbCmp.primaryValue}
                      </button>
                      <button
                        type="button"
                        className="tg tg-ig"
                        aria-pressed={focus === "ig"}
                        onClick={() => toggle("ig")}
                      >
                        Instagram: {igCmp.primaryValue}
                      </button>
                    </div>
                    <p className="plate-note">Jedna kropka to jedna odwiedzina z reklam w lipcu.</p>
                  </div>
                  <div className="unit-art" data-reveal>
                    <UnitDots fb={toNum(fbCmp.primaryValue)} ig={toNum(igCmp.primaryValue)} focus={focus} />
                  </div>
                </div>
              </div>
            )}

            {/* Plansza 4: skąd byli odbiorcy */}
            {fbPoland && igPoland && spotlight && (
              <div className="plate plate-apricot">
                <div className="wrap">
                  <h3 className="plate-h">{spotlight.eyebrow}</h3>
                  <div className="rings">
                    <figure className="ring-fig" data-reveal>
                      <ShareRing pct={fbPoland.value} tone="fb" />
                      <figcaption>
                        <span className="fig-num">{fbPoland.label}%</span>
                        <span>społeczności Facebooka z Polski (lipiec)</span>
                      </figcaption>
                    </figure>
                    <figure className="ring-fig" data-reveal>
                      <ShareRing pct={igPoland.value} tone="ig" />
                      <figcaption>
                        <span className="fig-num">{igPoland.label}%</span>
                        <span>odbiorców Instagrama z Polski (lipiec)</span>
                      </figcaption>
                    </figure>
                  </div>
                  {spotlight.statement && <p className="plate-statement plate-statement--ink">{spotlight.statement}</p>}
                </div>
              </div>
            )}

            <div className="wrap case-foot">
              {note && <p className="case-note">{note.paragraphs[0]}</p>}
              <a className="link link-strong" href={caseStudyHref}>
                Czytaj case study
              </a>
            </div>
          </section>
        )}

        {/* ---------- PROBLEM ---------- */}
        <section className="problem" aria-labelledby="c3-problem">
          <div className="wrap">
            <div className="head">
              <p className="sec-label">{problem.eyebrow}</p>
              <h2 id="c3-problem" className="h2">
                {problem.title}
              </h2>
              <p className="lede">{problem.lede}</p>
            </div>
            <ol className="problem-list">
              {problem.items.map((i) => (
                <li key={i.title} data-reveal>
                  <h3>{i.title}</h3>
                  <p>{i.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- USŁUGI ---------- */}
        <section className="services" id="uslugi" aria-labelledby="c3-services">
          <div className="wrap">
            <div className="head">
              <p className="sec-label">{services.eyebrow}</p>
              <h2 id="c3-services" className="h2">
                {services.title}
              </h2>
              <p className="lede">{services.lede}</p>
            </div>
            <ul className="svc-list">
              {services.items.map((s) => (
                <li key={s.title} data-reveal>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                </li>
              ))}
            </ul>
            <p className="closing">{services.closing}</p>
          </div>
        </section>

        {/* ---------- PROCES ---------- */}
        <section className="process" id="jak-pracuje" aria-labelledby="c3-process">
          <div className="wrap">
            <div className="head">
              <p className="sec-label">{process.eyebrow}</p>
              <h2 id="c3-process" className="h2">
                {process.title}
              </h2>
            </div>
            <div className="pline-wrap" data-reveal>
              <ProcessLine />
            </div>
            <ol className="steps">
              {process.steps.map((s, i) => (
                <li key={s.title}>
                  <span className="step-no">{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                </li>
              ))}
            </ol>
            <p className="closing">{process.closing}</p>
          </div>
        </section>

        {/* ---------- O MNIE + liczby jako kropki ---------- */}
        <section className="about" id="o-mnie" aria-labelledby="c3-about">
          <div className="wrap about-grid">
            <figure className="about-photo">
              <img src={photos.about.src} alt={photos.about.alt} width={1080} height={1080} loading="lazy" />
            </figure>
            <div className="about-copy">
              <p className="sec-label">{about.eyebrow}</p>
              <h2 id="c3-about" className="h2">
                {about.title}
              </h2>
              <p>
                <strong>Nazywam się Ela Chabko.</strong> {about.paragraphs[0].replace("Nazywam się Ela Chabko. ", "")}
              </p>
              <p>{about.paragraphs[1]}</p>
            </div>
          </div>
          <div className="wrap">
            <dl className="stats">
              {stats.map((s, i) => (
                <div key={s.label} className="stat" data-reveal>
                  <CountDots count={statCounts[i]} />
                  <dd>{s.value}</dd>
                  <dt>
                    {s.label}
                    <span>{s.hint}</span>
                  </dt>
                </div>
              ))}
            </dl>
            <p className="about-statement">{about.statement}</p>
          </div>
        </section>

        {/* ---------- DLA KOGO + CO ZYSKUJESZ ---------- */}
        <section className="who" aria-labelledby="c3-who">
          <div className="wrap who-grid">
            <div>
              <p className="sec-label">{forWhom.eyebrow}</p>
              <h2 id="c3-who" className="h2">
                {forWhom.title}
              </h2>
            </div>
            <ul className="who-list">
              {forWhom.situations.map((s) => (
                <li key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="wrap gains">
            <h3 className="gains-h">{benefits.title}</h3>
            <ul>
              {benefits.items.map((b) => (
                <li key={b.title}>
                  <strong>{b.title}</strong>
                  <span>{b.description}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- KONTAKT ---------- */}
        <section className="contact" aria-labelledby="c3-contact" data-cta-end>
          <div className="wrap contact-in">
            <p className="sec-label sec-label--on">{contact.eyebrow}</p>
            <h2 id="c3-contact" className="contact-title">
              {contact.title}
            </h2>
            <p className="contact-lede">{contact.lede}</p>
            <div className="cta-row">
              <button type="button" className="btn btn-white btn-lg" onClick={openContact}>
                {contact.cta}
              </button>
              <p className="note">{contact.note}</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="foot" data-cta-end>
        <div className="wrap foot-grid">
          <div className="foot-brand">
            <img src={brand.logoNav} alt="" width={48} height={48} />
            <p>
              <strong>{brand.name}</strong>
              <br />
              {brand.person}, {brand.role}
            </p>
            <a href={brand.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
          <div>
            <h2 className="foot-h">{certificates.title}</h2>
            <ul className="foot-list">
              {certificates.items.map((c) => (
                <li key={c.label}>
                  <a href={c.href} target="_blank" rel="noreferrer">
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="badges">
              {certificates.badges.map((b) => (
                <img key={b.alt} src={b.src} alt={b.alt} width={84} height={84} loading="lazy" />
              ))}
            </div>
          </div>
          <div>
            <ul className="foot-list">
              {footer.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
            <p className="copy">{footer.copyright}</p>
          </div>
        </div>
      </footer>

      <StickyCta label={cta.primaryAlt} />
    </div>
  );
}
