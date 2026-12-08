# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Owners and the people responsible for marketing in companies that **already do marketing**: social media, ads, a website and content are running, but it is getting harder to judge what is worth continuing and what the next step should be. No priority by industry, company size, or B2B vs B2C (confirmed; the 2027 article was deliberately reworded so it doesn't narrow to small firms).

Typical situations the site names (`src/components/ForWhom.tsx`):
- marketing runs piecemeal, with no single direction or hierarchy of priorities;
- the company faces a big move (new website, new messaging, a new channel, rebuilding how it acquires Clients);
- the team works but lacks a senior perspective that connects data, business context and execution;
- the owner wants a thinking partner, not one more person to work through a task list.

Secondary audience: clients outside Poland, served through the `/en` page (written collaboration, time zones are not a blocker).

## Product Purpose

Digitilio is the solo marketing consultancy of **Ela Chabko**. It helps companies put their marketing in order, set priorities and turn strategy into work the team can actually implement.

Services (`src/components/Services.tsx`): marketing diagnosis · marketing and communication strategy · implementation support (social media, content, campaigns, analytics, AI) · ongoing marketing support without a full-time senior marketing manager.

The site's success, in confirmed order of goals:
1. **A booked call:** the contact form ("Porozmawiajmy o Twoim marketingu", "15 min • bez zobowiązań").
2. **Trust and proof:** references, case studies and certificates close doubts before the call.
3. **International clients:** `/en` brings in enquiries from abroad.
4. **SEO / knowledge base:** articles in `/baza-wiedzy` (`/blog`) bring organic traffic and build expert standing.

## Positioning

**Strategy + implementation from one senior person.** Ela builds the direction and also helps carry it out, so she judges recommendations by whether the company will really be able to use them, not by how they sound in a presentation. A plan takes the real budget, time and team capacity into account. An agency that sells execution, or a strategist who ends at the deck, cannot honestly claim this.

Supporting threads that recur in the copy: the outcome is priorities and conscious things to drop, not a longer list of activities; data turned into conclusions; AI only where it solves a named problem.

## Operating Context

- Entry: a short call, no brief needed ("Nie musisz mieć gotowego briefu ani listy działań").
- Process (`src/components/Process.tsx`): diagnosis → priorities → turning decisions into a plan → implementation and conclusions, with a return to the data.
- The scope of each engagement is fitted to the company's situation, not to a ready-made package.
- Abroad: shared documents, written summaries, email; calls when they genuinely help. Reply usually within two business days; a direct "no" when it isn't a fit.

## Capabilities and Constraints

- **Stack:** Vite + React 18 + TypeScript, shadcn/ui (Radix) + Tailwind, framer-motion. A Lovable-originated project synced with GitHub (repo `ElaChabko`, PR flow staging → main).
- **SEO is load-bearing:** pages are prerendered at build time (`src/entry-server.tsx`, `scripts/prerender.mjs`), the sitemap is generated at build, structured data and `llms.txt` exist, and `/en` has hreflang. Text must exist in the HTML without waiting on JS (the hero animates in CSS for LCP).
- **Hosting:** Cloudflare Pages + Functions (`functions/api/contact.ts` sends via Resend with an optional marketing-consent topic; `/health`). Supabase client present.
- **Analytics and privacy:** GTM/GA4 with Consent Mode v2 (everything denied by default), our own cookie banner (`CookieConsent.tsx`, `src/lib/consent.ts`), internal traffic marked with `?internal=1`. Privacy policy and cookie policy pages exist (PL).
- **Routes:** `/`, `/en`, `/wspolprace` (+ `/wspolprace/:slug` case studies), `/baza-wiedzy`/`/blog` (+ `/blog/:slug`), `/polityka-prywatnosci`, `/polityka-cookies`, 404.
- **Languages:** Polish is primary; English is one standalone page (`/en`), not a full translation.

## Brand Commitments

- Name: **Digitilio**; the person behind it: **Ela Chabko**. Logo: `src/assets/logo.png`, `src/assets/logo-nav.webp`.
- Voice: first person singular ("pomagam", "analizuję") for Ela's work, plural ("ustalamy", "wdrażamy") for steps taken with the client. Calm, specific, anti-hype; short declarative claims ("Mniej przypadkowych działań. Więcej dobrych decyzji marketingowych."). No exaggerated promises.
- Capitalised "Klient/Klientów" in Polish copy: a deliberate convention, keep it.
- English copy keeps the same voice; hyphenated words (e-commerce) must not break across lines.

## Evidence on Hand

- **References (real, with documents):** Ideo Force (Vice-President of the Board), ID Group, Vaya Medical: quotes on `/wspolprace`, scans in `public/referencje/` (PDF + webp), logos in `public/logos/`. Plus a collective `Ela Referencje.pdf`.
- **Case study:** Meta Ads for a local podiatry practice, Dec 2025–Jul 2026 (`src/content/caseStudies/meta-ads-lokalny-biznes.ts`): Facebook 443 → 1830, Instagram 99 → 1207, PLN 0.14 per visit, 2335 profile visits, 1M views in July with a budget of about PLN 500.
- **Projects described on `/en`** (no client names): content and LinkedIn for load-planning software; positioning and messaging for the US market; Meta Ads with ROAS/CPA/GA4 analysis.
- **Certificates:** LinkedIn Marketing Strategy (verified link on Skilljar), plus files in `public/certyfikaty/`: HubSpot Email Marketing, TikTok Academy Advanced TikTok Shop Ads, Brand24 + Chatbeat AI Visibility / GEO, Google + SGH Umiejętności Jutra AI 2.0. Three LinkedIn Marketing Labs badges (Marketing Strategy, Marketing Fundamentals, Content & Creative Design) sit in `src/assets/1–3.webp`, not currently used on the site.
- **Figures:** 20+ brands (B2B and B2C projects), 25+ trainings (online and in person), 8+ years of experience. The "8+ years" hint differs between `About.tsx` ("marketing i komunikacja") and `StatsCarousel.tsx` ("strategia i content"); keep it consistent.
- **Photos of Ela:** `src/assets/hero-portrait.webp`, `src/assets/about-photo-new.webp`.
- **Articles:** 4 published posts listed in `src/content/blogs/index.ts` (2027 marketing plan, drone-industry communication, LinkedIn and people vs company, new technologies 2026); a fifth file (Meta support automation) is not published.
- **Absences:** no pricing, no packages, no video, no logos beyond the three above, and no further numbered case studies. Do not invent testimonials, clients, results or prices.

## Product Principles

1. **Decisions before activity.** Every section and article should help the reader understand what to do next, not add to their list.
2. **Proof beats claims.** A real quote, document or number from a case study always outweighs a general claim of expertise.
3. **Practicability is the differentiator.** Communicate that recommendations come from someone who also implements and works within the client's real constraints.
4. **One person, one voice.** The site is a personal consultancy: Ela's presence and first person are an asset, not something to hide behind "we, the agency".
5. **The way to a conversation stays easy.** No brief, 15 minutes, no commitment; nothing on the site should raise that threshold.
