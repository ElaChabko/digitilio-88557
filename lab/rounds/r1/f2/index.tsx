/**
 * f2 „Wydanie” – Editorial Grid / Magazine (katalog ui-ux-pro-max).
 * Paleta: Testimonial & Social Proof Widget (#191) – fiolet zaufania + złoto cytatu, na lila papierze.
 * Typografia: Magazine Style (#35) – Libre Bodoni (nagłówki, cytaty) + Public Sans (tekst).
 * Jeden mocny element: okładka z portretem Eli w łukowym oknie i dowody (cytaty + skany listów)
 * od razu pod nią.
 */
import { useState } from "react";
import { Menu, X } from "lucide-react";
import {
  about,
  articles,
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
import "./style.css";

type Growth = Extract<CaseStudySection, { type: "growth" }>;
const growth = caseStudy?.sections.find((s): s is Growth => s.type === "growth");

const dateFmt = new Intl.DateTimeFormat("pl-PL", { day: "numeric", month: "long", year: "numeric" });

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="f2-header">
      <div className="f2-wrap f2-header__bar">
        <a className="f2-brand" href="#top" aria-label={`${brand.name} – strona główna`}>
          <img src={brand.logoNav} alt="" width={44} height={44} />
          <span>{brand.name}</span>
        </a>
        <nav className="f2-nav" aria-label="Główna">
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
            <li>
              <a href={languageLink.href} lang="en" aria-label="English">
                {languageLink.label}
              </a>
            </li>
          </ul>
        </nav>
        <button type="button" className="f2-btn f2-btn--nav" onClick={openContact}>
          {cta.nav}
        </button>
        <button
          type="button"
          className="f2-menu"
          aria-expanded={open}
          aria-controls="f2-mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X aria-hidden size={22} /> : <Menu aria-hidden size={22} />}
          <span className="f2-sr">Menu</span>
        </button>
      </div>
      <nav id="f2-mobile-nav" className="f2-mobile-nav" aria-label="Główna (telefon)" hidden={!open}>
        <ul className="f2-wrap">
          {nav.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <a href={languageLink.href} lang="en">
              English
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default function EditorialIssue() {
  const [lead, ...otherRefs] = references;
  const [firstPara, ...restParas] = about.paragraphs;

  return (
    <div className="f2" id="top">
      <a className="f2-skip" href="#main">
        Przejdź do treści
      </a>
      <Header />

      <main id="main">
        {/* OKŁADKA */}
        <section className="f2-cover" aria-labelledby="f2-title">
          <div className="f2-wrap">
            <p className="f2-folio">
              <span>{brand.name}</span>
              <span>{brand.role}</span>
              <span>{brand.person}</span>
            </p>
          </div>
          <div className="f2-cover__stage">
            <figure className="f2-cover__panel">
              <img
                src={photos.portrait.src}
                alt={photos.portrait.alt}
                width={photos.portrait.width}
                height={photos.portrait.height}
                loading="eager"
              />
            </figure>
            <div className="f2-wrap f2-cover__text">
              <h1 id="f2-title" className="f2-cover__title">
                <span>{hero.titleLead}</span> <span>{hero.titleAccent}</span>
              </h1>
              <p className="f2-cover__lede">{hero.lede}</p>
              <div className="f2-cta">
                <button type="button" className="f2-btn f2-btn--primary" onClick={openContact}>
                  {hero.cta}
                </button>
                <p className="f2-note">{hero.note}</p>
              </div>
            </div>
          </div>
        </section>

        {/* REFERENCJE – wysoko */}
        <section className="f2-refs" id="referencje" aria-labelledby="f2-refs-title">
          <div className="f2-wrap">
            <h2 id="f2-refs-title" className="f2-label">
              Referencje
            </h2>
            <div className="f2-refs__grid">
              <figure className="f2-quote f2-quote--lead">
                <blockquote>
                  <p>{lead.quote}</p>
                </blockquote>
                <p className="f2-quote__more">{lead.description}</p>
                <figcaption>
                  <img src={lead.logo} alt={lead.company} loading="lazy" />
                  <span>
                    <strong>{lead.author}</strong>
                    {lead.position}
                  </span>
                </figcaption>
              </figure>
              <a className="f2-letter" href={lead.letterPdf}>
                <img src={lead.letterImage} alt={`List referencyjny ${lead.company}`} loading="lazy" />
                <span>List referencyjny {lead.company} (PDF)</span>
              </a>
              {otherRefs.map((r) => (
                <figure key={r.id} className="f2-quote">
                  <blockquote>
                    <p>{r.quote}</p>
                  </blockquote>
                  <figcaption>
                    <img src={r.logo} alt={r.company} loading="lazy" />
                    <span>
                      <strong>{r.author}</strong>
                      {r.position}
                    </span>
                  </figcaption>
                  <a className="f2-textlink" href={r.letterPdf}>
                    List referencyjny (PDF)
                  </a>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* PROBLEM */}
        <section className="f2-section" aria-labelledby="f2-problem">
          <div className="f2-wrap f2-split">
            <header>
              <p className="f2-kicker">{problem.eyebrow}</p>
              <h2 id="f2-problem" className="f2-h2">
                {problem.title}
              </h2>
            </header>
            <div>
              <p className="f2-intro">{problem.lede}</p>
              <ul className="f2-notes">
                {problem.items.map((item) => (
                  <li key={item.title}>
                    <h3 className="f2-h3">{item.title}</h3>
                    <p>{item.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* USŁUGI */}
        <section className="f2-section f2-services" id="uslugi" aria-labelledby="f2-services">
          <div className="f2-wrap">
            <header className="f2-head">
              <p className="f2-kicker">{services.eyebrow}</p>
              <h2 id="f2-services" className="f2-h2">
                {services.title}
              </h2>
              <p className="f2-lede">{services.lede}</p>
            </header>
            <ul className="f2-index">
              {services.items.map((item) => (
                <li key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </li>
              ))}
            </ul>
            <p className="f2-aside">
              {services.closing}{" "}
              <button type="button" className="f2-inline-cta" onClick={openContact}>
                {cta.primaryAlt}
              </button>
            </p>
          </div>
        </section>

        {/* PROCES */}
        <section className="f2-section" id="jak-pracuje" aria-labelledby="f2-process">
          <div className="f2-wrap">
            <header className="f2-head">
              <p className="f2-kicker">{process.eyebrow}</p>
              <h2 id="f2-process" className="f2-h2">
                {process.title}
              </h2>
              <p className="f2-lede">{process.lede}</p>
            </header>
            <ol className="f2-steps">
              {process.steps.map((step, i) => (
                <li key={step.title}>
                  <span className="f2-steps__n" aria-hidden>
                    {i + 1}
                  </span>
                  <h3 className="f2-h3">{step.title}</h3>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>
            <p className="f2-pull">{process.closing}</p>
          </div>
        </section>

        {/* CASE STUDY */}
        {caseStudy && (
          <section className="f2-feature" aria-labelledby="f2-case">
            <div className="f2-wrap">
              <p className="f2-kicker">Case study</p>
              <div className="f2-feature__grid">
                <header>
                  <h2 id="f2-case" className="f2-h2 f2-h2--feature">
                    {caseStudy.title}
                  </h2>
                  <p className="f2-feature__meta">
                    {caseStudy.period}
                    <br />
                    {caseStudy.industry}
                  </p>
                  <p className="f2-feature__lead">{caseStudy.lead}</p>
                  <a className="f2-btn f2-btn--light" href={caseStudyHref}>
                    Czytaj case study
                  </a>
                </header>
                <dl className="f2-figures">
                  {growth?.items.map((g) => (
                    <div key={g.name} className="f2-figures__big">
                      <dt>{g.name}, obserwujący</dt>
                      <dd>
                        <span className="f2-from">{g.from}</span>
                        <span aria-label="do"> → </span>
                        {g.to}
                      </dd>
                    </div>
                  ))}
                  {caseStudy.results.slice(1).map((r) => (
                    <div key={r.label}>
                      <dt>{r.label}</dt>
                      <dd>{r.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </section>
        )}

        {/* O MNIE */}
        <section className="f2-section f2-about" id="o-mnie" aria-labelledby="f2-about">
          <div className="f2-wrap f2-about__grid">
            <figure className="f2-about__photo">
              <img
                src={photos.desk.src}
                alt={photos.desk.alt}
                width={photos.desk.width}
                height={photos.desk.height}
                loading="lazy"
              />
            </figure>
            <div className="f2-about__text">
              <p className="f2-kicker">{about.eyebrow}</p>
              <h2 id="f2-about" className="f2-h2">
                {about.title}
              </h2>
              <p className="f2-dropcap">
                Nazywam się <strong>{brand.person}</strong>
                {firstPara.replace(`Nazywam się ${brand.person}`, "")}
              </p>
              {restParas.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
              <p className="f2-pull f2-pull--left">{about.statement}</p>
              <aside className="f2-factbox" aria-label="W liczbach">
                <dl>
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
              </aside>
              <button type="button" className="f2-btn f2-btn--primary" onClick={openContact}>
                {about.cta}
              </button>
            </div>
          </div>
        </section>

        {/* DLA KOGO */}
        <section className="f2-section f2-forwhom" aria-labelledby="f2-forwhom">
          <div className="f2-wrap">
            <header className="f2-head">
              <p className="f2-kicker">{forWhom.eyebrow}</p>
              <h2 id="f2-forwhom" className="f2-h2">
                {forWhom.title}
              </h2>
              <p className="f2-lede">{forWhom.lede}</p>
            </header>
            <ul className="f2-situations">
              {forWhom.situations.map((s) => (
                <li key={s.title}>
                  <p className="f2-situations__tag">{s.eyebrow}</p>
                  <h3 className="f2-h3">{s.title}</h3>
                  <p>{s.description}</p>
                </li>
              ))}
            </ul>
            <div className="f2-benefits">
              <div>
                <h3 className="f2-h2 f2-h2--sub">{benefits.title}</h3>
                <p className="f2-lede">{benefits.lede}</p>
              </div>
              <dl>
                {benefits.items.map((b) => (
                  <div key={b.title}>
                    <dt>{b.title}</dt>
                    <dd>{b.description}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* ARTYKUŁY */}
        <section className="f2-section f2-articles" aria-labelledby="f2-articles">
          <div className="f2-wrap">
            <div className="f2-articles__head">
              <h2 id="f2-articles" className="f2-h2 f2-h2--sub">
                Z bazy wiedzy
              </h2>
              <a className="f2-textlink" href="/baza-wiedzy">
                Wszystkie artykuły
              </a>
            </div>
            <ul className="f2-articles__list">
              {articles.slice(0, 4).map((a) => (
                <li key={a.slug}>
                  <a href={a.href}>
                    <img src={a.image} alt="" loading="lazy" />
                    <span className="f2-articles__meta">
                      {a.category}, {a.readTime}
                    </span>
                    <span className="f2-articles__title">{a.title}</span>
                    <time dateTime={a.date}>{dateFmt.format(new Date(a.date))}</time>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* KONTAKT */}
        <section className="f2-contact" aria-labelledby="f2-contact">
          <div className="f2-wrap f2-contact__inner">
            <p className="f2-contact__pre">{benefits.closing}</p>
            <h2 id="f2-contact" className="f2-contact__title">
              {contact.title}
            </h2>
            <p className="f2-contact__lede">{contact.lede}</p>
            <button type="button" className="f2-btn f2-btn--primary f2-btn--big" onClick={openContact}>
              {contact.cta}
            </button>
            <p className="f2-note">{contact.note}</p>
          </div>
        </section>
      </main>

      <footer className="f2-footer">
        <div className="f2-wrap f2-footer__grid">
          <div className="f2-footer__brand">
            <img src={brand.logo} alt="" width={84} height={84} loading="lazy" />
            <p>
              <strong>{brand.name}</strong>
              <br />
              {brand.person}, {brand.role}
            </p>
            <a className="f2-textlink" href={brand.linkedin}>
              LinkedIn
            </a>
          </div>
          <div>
            <h2 className="f2-footer__h">{certificates.title}</h2>
            <p className="f2-footer__lede">{certificates.lede}</p>
            <ul className="f2-footer__certs">
              {certificates.items.map((c) => (
                <li key={c.label}>
                  <a href={c.href}>{c.label}</a>
                </li>
              ))}
            </ul>
            <ul className="f2-badges">
              {certificates.badges.map((b) => (
                <li key={b.alt}>
                  <img src={b.src} alt={b.alt} width={96} height={96} loading="lazy" />
                </li>
              ))}
            </ul>
          </div>
          <div className="f2-footer__legal">
            <ul>
              {footer.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
            <p>{footer.copyright}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
