# Design lab Digitilio – ROUND 2 – shared brief (read fully)

You are a designer in round 2 of the Digitilio "Design lab". digitilio.pl is the homepage of a Polish solo marketing consultancy (Ela Chabko). The owners vote like/dislike on variants blind; winners seed the next round. Repo root: /Users/mareksek/code/digitilio-88557

## Read first
1. PRODUCT.md – product truth, voice, evidence, what must NEVER be invented.
2. lab/README.md – the variant contract (mandatory).
3. lab/kit/content.ts – the ONLY source of text, numbers and images (it already fixes Polish typography: en dashes, non-breaking spaces).
4. DESIGN.md describes the CURRENT site (= variant 0). Reference only, not rules. Ignore Impeccable hook remarks about mismatch with DESIGN.md in lab/ files; act on other detector findings.
5. docs/design-lab.md – round 1 history.

## Round 1 results (Marek's votes; Ela hasn't voted yet)
LIKED (YES): r1/a1 "Czerwony długopis" (homepage as a strategy document corrected in red pen), r1/a3 "Wieczorna rozmowa" (dark, cinematic, plum + lamp light, proof-first), r1/b2 "Przejrzystość" (light, calm, serif headlines, Ela's cut-out portrait leading, frosted panels), r1/c1 "Sito" (Polish poster school, flat cut-paper colour planes, dots sieved from chaos into 3 decisions), r1/d2 "Dziennik decyzji" (proof before promises: the case study as an interactive decision log with real charts), r1/f2 "Wydanie" (magazine profile/cover, Libre Bodoni, gold rules).
SKIPPED (neutral): v0 (current site), r1/b1, b3, c2, c3, d1, d3.
REJECTED: r1/a2 "Macierz" (priority-board sorter, flat checkerboard cards), r1/f1 "Siatka priorytetów" (Swiss 12-col grid, ultramarine), r1/f3 "Tablica" (dense bento grid).
Source of every round-1 variant: lab/rounds/r1/<id>/ (index.tsx, style.css, meta.json); screenshots: lab/.shots/r1/<id>/*.png (view with the Read tool). Study the ones your assignments derive from before designing.

## Marek's answers – binding for EVERY round-2 variant
- Light page preferred (dark only where your assignment says so).
- NOT denser: airy, generous spacing, less content per screen.
- MORE colour: full colour planes/fields, not mostly white with an accent.
- VIOLET STAYS the Digitilio brand colour (any shade: plum, amethyst, ink-violet, lavender, ultraviolet), plus accents of your choice.
- Gradients and glows in the background are OK.
- Own illustrations/graphics (schemes, diagrams) are welcome.
- Scroll animations are a plus; interactive elements are a plus.
- First screen: little text – the headline and the button (+ optional photo/visual). Move the lede lower or keep it to one short line.
- Call-to-talk button always visible, also while scrolling (sticky/floating CTA that hides when the contact section or footer is in view; must not cover content on 390).
- References (real quotes/logos from the kit) HIGH – right under the first screen.
- The case study with numbers (443 → 1830 etc.) belongs on the homepage.
- Ela's numbers (20+ marek, 25+ szkoleń, 8+ lat) prominently shown.
- The page may be bold and unusual for the industry.
- Mobile first: design and judge at 390 px first, then scale up to 1440 and 2560.
Still OPEN (your call, vary it): serif vs sans, rounded vs sharp, photos vs illustrations, articles on the homepage.

## Contract and hard rules (same as round 1)
- Folder per variant: lab/rounds/r2/<id>/ with index.tsx (default export = whole homepage), style.css (own reset or `import "@lab/kit/tailwind.css"`), meta.json:
  { "id": "<id>", "name": "<short name>", "direction": "<one sentence in Polish>", "designer": "<letter>", "skills": [...], "kind": "refined|hybrid|second-chance|new", "family": ["r1:a1", ...] }
  ("family" lists the round-1 variants it derives from; [] for new.)
- Full homepage in Polish: nav (kit logo, links, "Skontaktuj się"), hero + CTA, references high, case study, problem, services, process, about Ela + stats, for whom / benefits (may be condensed), closing contact CTA, footer (certificates + policy links). Reorder/merge/condense freely.
- Text verbatim from the kit (cut, choose, reorder; tiny UI labels OK). NEVER invent claims, numbers, clients, prices, testimonials, case studies, awards, years, or advice the kit doesn't give (incl. text inside illustrations and widgets).
- Images: only kit assets + your own SVG/CSS graphics. The desk photo (photos.desk) has a sparkle watermark in the bottom-right corner: always crop the bottom ≥10% (e.g. 4:5 box, object-position 50% 20%).
- Every CTA calls openContact() from @lab/kit. No new npm packages; don't edit package.json, vite config, src/, the kit, other folders, votes.json; no git. Only your own folders and lab/.shots/r2/<your ids>.
- Fonts: Google Fonts via @import at the top of style.css (check ąćęłńóśźż), system fonts, or installed Poppins.
- Libraries: react, framer-motion, lucide-react, @/components/ui/* (then import @lab/kit/tailwind.css and set the shadcn CSS vars yourself), recharts, embla-carousel.
- 390 → 2560 px with no horizontal scroll, composed at 2560. Light AND dark system scheme both intentional (real prefers-color-scheme adaptation, or explicit color-scheme). WCAG AA, visible focus, semantic headings, alt text, prefers-reduced-motion respected. text-wrap: balance on headings, pretty on body.
- Round-1 reviewer's craft floor (avoid): left-bar accent stripes on quotes/boxes; pill/tag chrome above every heading; default arch-framed portraits; identical rounded-card grids for every section (SaaS card kit); hero-metric template (giant number + small label tiles) as the only way to show numbers; bounce easing; hard offset "neobrutalist" shadows unless the concept needs them; preset sorters/selectors that imply advice; CTA below the first viewport.
- The lab shell captures ←/→/↓/Backspace/K/M except inside form fields and in keyboard-focused composite widgets (tabs/radio/toggle groups) – mouse/touch interactions must work.
- Within one designer, the variants must be CLEARLY different from each other and from other designers' families; within a family, each variant must push a different aspect (not three shades).

## Preview & QA (mandatory, iterate until clean)
Dev server already runs on http://localhost:8080 – do not start/stop another one.
- Preview: http://localhost:8080/lab/frame.html?round=r2&id=<id>
- Shots + checks: `cd /Users/mareksek/code/digitilio-88557 && npm run -s lab:shot -- --round r2 --id <id>` (JSON: overflowX, offenders, broken images, console errors; PNG slices in lab/.shots/r2/<id>/ at 390/1440/2560 × light/dark; retries automatically on Vite reloads). Quick loops: `--widths 390,1440 --schemes light`. Look at the PNGs with Read. Fix, repeat, then one final full run per variant.
- Type-check: `npx tsc -p lab/tsconfig.json --noEmit` (fix errors in your files only).

## Final report (last message)
Per variant: id, name, kind + family, one-sentence direction, palette + fonts, QA result, remaining issues. Concise. Stay available for reviewer fixes.
