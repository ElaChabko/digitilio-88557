#!/usr/bin/env node
/**
 * Zrzuty i automatyczne sprawdzenia wariantu (kontrola jakości).
 *
 *   npm run lab:shot -- --id a1                 (runda r1, 390/1440/2560 px, jasny + ciemny)
 *   npm run lab:shot -- --round r1 --id a1 --widths 390,1440 --schemes light
 *
 * Wymaga działającego `npm run dev` (port 8080; zmiana: --base http://localhost:XXXX).
 * Używa zainstalowanego Google Chrome przez playwright-core (bez pobierania przeglądarek).
 *
 * Wynik: lab/.shots/<runda>/<id>/<szerokość>-<motyw>-NN.png (kawałki całej strony,
 * zmniejszone do ≤ 1024 px szerokości) + raport JSON na stdout:
 * poziomy scroll, elementy wystające poza ekran, zepsute obrazki, błędy konsoli.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const labDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const arg = (name, fallback) => {
  const i = args.indexOf(name);
  return i === -1 ? fallback : args[i + 1];
};

const round = arg("--round", "r1");
const id = arg("--id");
const base = arg("--base", "http://localhost:8080");
const widths = arg("--widths", "390,1440,2560").split(",").map(Number);
const schemes = arg("--schemes", "light,dark").split(",");
const outDir = arg("--out", path.join(labDir, ".shots", round, id ?? ""));
const sliceArg = arg("--slice"); // wysokość kawałka = szerokość × ratio (domyślnie 1.4, telefon 2.6)

if (!id) {
  console.error("Podaj --id wariantu, np. --id a1");
  process.exit(1);
}

fs.mkdirSync(outDir, { recursive: true });
for (const f of fs.readdirSync(outDir)) if (f.endsWith(".png")) fs.unlinkSync(path.join(outDir, f));

const launch = async () => {
  try {
    return await chromium.launch({ channel: "chrome" });
  } catch {
    return await chromium.launch();
  }
};

const browser = await launch();
const report = { round, id, url: `${base}/lab/frame.html?round=${round}&id=${id}`, runs: [] };

for (const scheme of schemes) {
  for (const width of widths) {
    const height = width <= 480 ? 844 : width >= 2000 ? 1440 : 900;
    const scale = Math.min(1, 1024 / width);
    // Inni projektanci zapisują pliki -> Vite przeładowuje ramkę. Wtedy próbujemy ponownie.
    for (let attempt = 1; ; attempt++) {
      let context;
      try {
        context = await browser.newContext({
          viewport: { width, height },
          deviceScaleFactor: scale,
          colorScheme: scheme === "dark" ? "dark" : "light",
          reducedMotion: "no-preference",
        });
        const page = await context.newPage();
        const consoleErrors = [];
        page.on("console", (m) => m.type() === "error" && consoleErrors.push(m.text().slice(0, 300)));
        page.on("pageerror", (e) => consoleErrors.push(String(e).slice(0, 300)));

        await page.goto(report.url, { waitUntil: "networkidle", timeout: 60_000 });
        await page.waitForFunction(() => document.documentElement.dataset.labReady, null, { timeout: 30_000 });
        await page.waitForTimeout(600);

        // Przewiń całą stronę, żeby odpaliły się animacje „przy wejściu w widok”.
        const fullHeight = await page.evaluate(() => document.documentElement.scrollHeight);
        for (let y = 0; y < fullHeight; y += Math.round(height * 0.6)) {
          await page.evaluate((v) => window.scrollTo(0, v), y);
          await page.waitForTimeout(120);
        }
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.waitForTimeout(900);

        const checks = await page.evaluate(() => {
          const vw = document.documentElement.clientWidth;
          const overflowX = Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) - vw;
          const offenders = [];
          for (const el of document.body.querySelectorAll("*")) {
            if (el.closest("[data-lab-overlay]")) continue;
            const r = el.getBoundingClientRect();
            if (r.width === 0 || r.height === 0) continue;
            if (r.right > vw + 1 || r.left < -1) {
              const style = getComputedStyle(el);
              if (style.position === "fixed" && style.visibility === "hidden") continue;
              // pomiń elementy, których przodek ucina overflow
              let clipped = false;
              for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
                const ps = getComputedStyle(p);
                if (["hidden", "clip"].includes(ps.overflowX) || ["hidden", "clip"].includes(ps.overflow)) {
                  const pr = p.getBoundingClientRect();
                  if (pr.right <= vw + 1 && pr.left >= -1) {
                    clipped = true;
                    break;
                  }
                }
              }
              if (clipped) continue;
              offenders.push({
                tag: el.tagName.toLowerCase(),
                cls: (el.getAttribute("class") || "").slice(0, 80),
                text: (el.textContent || "").trim().slice(0, 60),
                left: Math.round(r.left),
                right: Math.round(r.right),
              });
            }
          }
          const brokenImages = [...document.images]
            .filter((img) => img.complete && img.naturalWidth === 0)
            .map((img) => img.currentSrc || img.src);
          const missingAlt = [...document.images].filter((img) => !img.hasAttribute("alt")).length;
          return {
            viewportWidth: vw,
            overflowX: Math.max(0, overflowX),
            offenders: offenders.slice(0, 8),
            brokenImages,
            missingAlt,
            pageHeight: document.documentElement.scrollHeight,
          };
        });

        // Zrzut całej strony w kawałkach
        const pageHeight = checks.pageHeight;
        const sliceH = Math.round(width * (sliceArg ? Number(sliceArg) : width <= 480 ? 2.6 : 1.4));
        const shots = [];
        for (let y = 0, n = 0; y < pageHeight; y += sliceH, n++) {
          const file = path.join(outDir, `${width}-${scheme}-${String(n).padStart(2, "0")}.png`);
          await page.screenshot({
            path: file,
            fullPage: true,
            clip: { x: 0, y, width, height: Math.min(sliceH, pageHeight - y) },
          });
          shots.push(path.relative(process.cwd(), file));
        }

        report.runs.push({ width, scheme, ...checks, consoleErrors: [...new Set(consoleErrors)].slice(0, 10), shots });
        await context.close();
        break;
      } catch (error) {
        await context?.close().catch(() => {});
        if (attempt >= 4) throw error;
        console.error(`(${width}/${scheme}) ponawiam po: ${String(error.message ?? error).split("\n")[0]}`);
        await new Promise((r) => setTimeout(r, 1500 * attempt));
      }
    }
  }
}

await browser.close();
console.log(JSON.stringify(report, null, 2));
