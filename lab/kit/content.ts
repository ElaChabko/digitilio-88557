/**
 * WSPÓLNY KIT TREŚCI DESIGN LABU – jedyne źródło tekstów, liczb i zdjęć dla wariantów.
 *
 * Zasady (z PRODUCT.md):
 * - Teksty są dosłownie z obecnej strony digitilio.pl. Można je skracać (wycinać zdania),
 *   przestawiać kolejność sekcji i wybierać, co pokazać. Nie wolno dopisywać nowych
 *   obietnic, liczb, klientów, cen, opinii ani case studies.
 * - Drobne etykiety interfejsu (np. „Referencje”, „Case study”, „Czytaj”, „Menu”) są OK.
 * - Głos: pierwsza osoba (Ela) przy jej pracy, „my” przy krokach z Klientem.
 *   „Klient/Klientów” wielką literą – to celowa konwencja.
 * - Artykuły i case study importujemy z src/content, żeby nie dublować danych.
 */
import { blogPosts } from "@/content/blogs/index";
import { caseStudies } from "@/content/caseStudies";

import portrait from "@/assets/hero-portrait.webp";
import aboutPhoto from "@/assets/about-photo-new.webp";
import deskPhoto from "@/assets/contact-bottom-image.webp";
import logo from "@/assets/logo.png";
import logoNav from "@/assets/logo-nav.webp";
import heroVisual from "@/assets/hero-visual.jpg";
import badgeStrategy from "@/assets/1.webp";
import badgeFundamentals from "@/assets/2.webp";
import badgeContent from "@/assets/3.webp";

/* ------------------------------------------------------------------ */
/* Polska typografia                                                   */
/* ------------------------------------------------------------------ */

/**
 * „ - ” -> „ – ” (półpauza) i twarda spacja po jednoliterowych spójnikach/przyimkach
 * (w, z, i, a, o, u), żeby nie zostawały na końcu linii. Dotyczy tylko tekstów ze spacjami
 * (adresy i ścieżki obrazów zostają bez zmian).
 */
export const fixText = (text: string) =>
  text.includes(" ")
    ? text
        .replace(/ - /g, " – ")
        .replace(/(^|[\s(„])([wzioauWZIOAU]) /g, "$1$2\u00a0")
        .replace(/(^|[\s(„])([wzioauWZIOAU]) /g, "$1$2\u00a0")
    : text;

/** Poprawia typografię wszystkich tekstów w obiekcie (w miejscu) i go zwraca. */
export function polishTypography<T>(value: T): T {
  const walk = (node: unknown): unknown => {
    if (typeof node === "string") return fixText(node);
    if (Array.isArray(node)) {
      node.forEach((item, i) => (node[i] = walk(item)));
      return node;
    }
    if (node && typeof node === "object") {
      for (const key of Object.keys(node)) {
        (node as Record<string, unknown>)[key] = walk((node as Record<string, unknown>)[key]);
      }
    }
    return node;
  };
  return walk(value) as T;
}

/* ------------------------------------------------------------------ */
/* Marka i zdjęcia                                                     */
/* ------------------------------------------------------------------ */

export const brand = {
  name: "Digitilio",
  person: "Ela Chabko",
  role: "strategia marketingowa i doradztwo",
  linkedin: "https://www.linkedin.com/in/ela-chabko/",
  /** Okrągły znak Digitilio (1080×1080, PNG). */
  logo,
  /** Ten sam znak w małym rozmiarze do nawigacji (160×160). */
  logoNav,
};

export const photos = {
  /** Ela, portret do pasa, biała marynarka, ręce skrzyżowane, jasnofioletowe tło. 1080×1350. */
  portrait: { src: portrait, alt: "Ela Chabko – Digitilio", width: 1080, height: 1350 },
  /** Ela, kadr kwadratowy, biała marynarka, niebiesko-fioletowe tło. 1080×1080. */
  about: { src: aboutPhoto, alt: "Ela Chabko - Digitilio", width: 1080, height: 1080 },
  /** Ela przy biurku z laptopem i kubkiem, fioletowo-niebieskie tło. 832×1248. */
  desk: { src: deskPhoto, alt: "Ela Chabko przy pracy", width: 832, height: 1248 },
  /** Abstrakcyjne tło hero obecnej strony (fioletowe). 1920×1080. Opcjonalne. */
  heroVisual: { src: heroVisual, alt: "", width: 1920, height: 1080 },
};

/* ------------------------------------------------------------------ */
/* Nawigacja i CTA                                                     */
/* ------------------------------------------------------------------ */

export const nav = [
  { label: "Usługi", href: "#uslugi" },
  { label: "Jak pracuję", href: "#jak-pracuje" },
  { label: "Współprace", href: "/wspolprace" },
  { label: "O mnie", href: "#o-mnie" },
  { label: "Baza wiedzy", href: "/baza-wiedzy" },
];

export const languageLink = { label: "EN", href: "/en" };

export const cta = {
  /** Przycisk w nawigacji. */
  nav: "Skontaktuj się",
  /** Główny przycisk (wersja z hero obecnej strony). */
  primary: "Porozmawiajmy o Twojej marce",
  /** Główny przycisk (wersja z sekcji O mnie i z zamknięcia strony). */
  primaryAlt: "Porozmawiajmy o Twoim marketingu",
  /** Podpis pod przyciskiem – dwie istniejące wersje. */
  note: "Bez zobowiązań • 15 min rozmowy",
  noteShort: "15 min • bez zobowiązań",
};

/* ------------------------------------------------------------------ */
/* Sekcje strony głównej (kolejność jak na obecnej stronie)            */
/* ------------------------------------------------------------------ */

export const hero = {
  titleLead: "Mniej przypadkowych działań.",
  titleAccent: "Więcej dobrych decyzji marketingowych.",
  lede:
    "Pomagam firmom uporządkować marketing, wybrać priorytety i przełożyć strategię na działania, które da się optymalnie wdrożyć.",
  cta: cta.primary,
  note: cta.note,
};

export const problem = {
  eyebrow: "Znasz ten scenariusz?",
  title: "Marketing działa. Tylko coraz trudniej powiedzieć, co naprawdę ma sens.",
  lede:
    "W wielu firmach problemem nie jest brak działań. Publikacje powstają, kampanie są uruchamiane i pojawiają się kolejne pomysły, ale z czasem coraz trudniej zdecydować, które z nich naprawdę warto kontynuować.",
  items: [
    {
      number: "01",
      title: "Działania są rozproszone",
      description:
        "Social media, reklamy, strona i content funkcjonują obok siebie, ale nie zawsze wynikają z jednego kierunku.",
    },
    {
      number: "02",
      title: "Pomysłów jest więcej niż zasobów",
      description:
        "Trudno zdecydować, co powinno być priorytetem, co może poczekać, a z czego najlepiej zrezygnować.",
    },
    {
      number: "03",
      title: "Dane są, ale brakuje wniosków",
      description:
        "Raport pokazuje zasięgi, kliknięcia i ruch, jednak nie zawsze odpowiada na pytanie, co z tych wyników wynika dla marketingu firmy.",
    },
    {
      number: "04",
      title: "AI dokłada kolejne możliwości",
      description:
        "Nowe narzędzia mają sens dopiero wtedy, gdy wiadomo, jaki problem mają rozwiązać i co rzeczywiście mają usprawnić.",
    },
  ],
};

export const services = {
  eyebrow: "Jak mogę pomóc?",
  title: "Od diagnozy problemu po wsparcie we wdrożeniu.",
  lede: "Zakres współpracy dobieramy do sytuacji firmy, a nie do gotowego pakietu usług.",
  items: [
    {
      number: "01",
      title: "Diagnoza marketingu",
      description:
        "Gdy działań jest dużo, ale trudno ocenić, które naprawdę warto rozwijać. Analizuję komunikację, kanały i dane, a następnie porządkuję problemy oraz priorytety.",
    },
    {
      number: "02",
      title: "Strategia marketingowa i komunikacji",
      description:
        "Gdy potrzebujesz jednego kierunku zamiast kolejnych niezależnych działań. Porządkujemy pozycjonowanie, komunikację, rolę kanałów, cele i sposób wdrożenia.",
    },
    {
      number: "03",
      title: "Wsparcie we wdrożeniu",
      description:
        "Gdy kierunek jest już ustalony, ale potrzebujesz pomocy w realizacji. Zakres może obejmować social media, content, kampanie, analitykę lub wykorzystanie AI.",
    },
    {
      number: "04",
      title: "Stałe wsparcie marketingowe",
      description:
        "Gdy potrzebujesz regularnego spojrzenia na wyniki, priorytety i bieżące decyzje bez zatrudniania senior marketing managera na pełny etat.",
    },
  ],
  closing:
    "Nie wiesz, który zakres będzie właściwy? Zaczynamy od sytuacji i problemu, a nie od wyboru usługi.",
};

export const process = {
  eyebrow: "Jak pracuję?",
  title: "Najpierw trzeba dobrze zrozumieć problem.",
  lede:
    "Nie zaczynam od kanału, formatu ani listy działań. Najpierw chcę zrozumieć, co dzieje się w marketingu firmy, gdzie rzeczywiście leży problem i jakie decyzje mają dziś największe znaczenie.",
  steps: [
    {
      number: "01",
      title: "Diagnozuję sytuację",
      description:
        "Analizuję cele, dotychczasowe działania, komunikację, kanały, dane i dostępne zasoby. Szukam nie tylko tego, co nie działa, ale również miejsc, w których firma niepotrzebnie traci czas lub uwagę.",
    },
    {
      number: "02",
      title: "Ustalamy priorytety",
      description:
        "Nie każda dobra możliwość jest właściwym kierunkiem na teraz. Określamy, czym warto zająć się w pierwszej kolejności, co może poczekać i z jakich działań najlepiej zrezygnować.",
    },
    {
      number: "03",
      title: "Przekładamy decyzje na plan",
      description:
        "Rekomendacje zamieniamy na konkretne działania, odpowiedzialności, kanały i sposób mierzenia efektów. Plan musi uwzględniać realny budżet, czas i możliwości zespołu.",
    },
    {
      number: "04",
      title: "Wdrażamy i wyciągamy wnioski",
      description:
        "Jeśli zakres współpracy tego wymaga, wspieram również realizację. Później wracamy do danych, oceniamy efekty i korygujemy kierunek zamiast trzymać się założeń, które przestały działać.",
    },
  ],
  closing:
    "Strategia nie kończy się na prezentacji. Powinna ułatwiać podejmowanie kolejnych decyzji i dawać się wykorzystać w codziennej pracy.",
};

export const about = {
  eyebrow: "O mnie",
  title: "Marketing znam z kilku stron stołu.",
  /** Pierwszy akapit zaczyna się od imienia – na stronie „Ela Chabko” jest pogrubione. */
  paragraphs: [
    "Nazywam się Ela Chabko. Łączę strategiczne spojrzenie z doświadczeniem w codziennym wdrażaniu marketingu, dzięki czemu rekomendacje oceniam nie tylko przez pryzmat tego, jak brzmią na prezentacji, ale również tego, czy firma rzeczywiście będzie w stanie je wykorzystać.",
    "Pracuję przy strategii, komunikacji, social mediach, content marketingu, kampaniach i analityce. Korzystam również z AI i automatyzacji, ale tylko tam, gdzie pomagają usprawnić proces, poprawić jakość pracy albo podejmować decyzje na lepszej podstawie.",
    "Nie interesuje mnie dokładanie kolejnych działań tylko po to, żeby marketing wyglądał na bardziej aktywny. Znacznie ważniejsze jest dla mnie ustalenie, co naprawdę ma sens dla konkretnej firmy, jej Klientów, budżetu i możliwości zespołu.",
  ],
  statement:
    "Strategia powinna pomagać podejmować decyzje, a nie tylko dobrze wyglądać w prezentacji.",
  cta: cta.primaryAlt,
};

/** Jedyne liczby o Eli, jakie wolno pokazać. */
export const stats = [
  { value: "20+", label: "marek", hint: "projekty B2B i B2C" },
  { value: "25+", label: "szkoleń", hint: "online i stacjonarnie" },
  { value: "8+", label: "lat doświadczenia", hint: "marketing i komunikacja" },
];

export const forWhom = {
  eyebrow: "Dla kogo?",
  title: "Nie musisz zaczynać marketingu od zera, żeby potrzebować nowego kierunku.",
  lede:
    "Najczęściej pracuję z właścicielami i osobami odpowiedzialnymi za marketing w firmach, w których działania już trwają, ale coraz trudniej ocenić, co powinno być kolejnym krokiem.",
  situations: [
    {
      eyebrow: "Porządkowanie",
      title: "Marketing działa po kawałku",
      description:
        "Social media, kampanie, strona i content są prowadzone, ale brakuje jednego kierunku i jasnej hierarchii priorytetów.",
    },
    {
      eyebrow: "Zmiana",
      title: "Firma jest przed ważnym ruchem",
      description:
        "Nowa strona, zmiana komunikacji, kolejny kanał albo przebudowa sposobu pozyskiwania Klientów wymagają szerszej decyzji niż wybór kolejnego narzędzia.",
    },
    {
      eyebrow: "Perspektywa",
      title: "Brakuje senioralnego spojrzenia",
      description:
        "Zespół działa, ale potrzebuje kogoś, kto połączy dane, kontekst biznesowy i wykonanie, a następnie pomoże ocenić, co rzeczywiście ma sens.",
    },
    {
      eyebrow: "Decyzje",
      title: "Potrzebujesz partnera do myślenia",
      description:
        "Nie kolejnej osoby do realizowania listy zadań, ale kogoś, z kim można zweryfikować kierunek, priorytety i kolejne decyzje marketingowe.",
    },
  ],
  callout: {
    title: "Nie szukasz „więcej marketingu”. Potrzebujesz wiedzieć, co zrobić dalej.",
    text: "Zakres współpracy wynika z sytuacji firmy, jej celów i realnych możliwości, a nie z gotowego pakietu działań.",
  },
};

export const benefits = {
  eyebrow: "Co zyskujesz?",
  title: "Po współpracy wiesz, co robić dalej.",
  lede:
    "Efektem współpracy nie ma być dłuższa lista działań. Potrzebujesz wiedzieć, co jest priorytetem, dlaczego właśnie to i jak przełożyć decyzje na codzienną pracę marketingu.",
  items: [
    {
      title: "Klarowność",
      description:
        "Wiesz, gdzie naprawdę leży problem i które działania mają największe znaczenie dla dalszego marketingu.",
    },
    {
      title: "Priorytety",
      description:
        "Masz jasność, czym warto zająć się teraz, co może poczekać i z czego lepiej świadomie zrezygnować.",
    },
    {
      title: "Plan do wdrożenia",
      description:
        "Rekomendacje uwzględniają realny budżet, czas i możliwości zespołu, zamiast kończyć się na prezentacji pełnej dobrych pomysłów.",
    },
    {
      title: "Lepsze decyzje",
      description:
        "Kolejne działania oceniasz na podstawie celu, danych i kontekstu biznesowego, a nie wyłącznie intuicji albo aktualnego trendu.",
    },
  ],
  closing:
    "Dobry marketing nie polega na robieniu wszystkiego. Część wartości polega właśnie na tym, żeby wiedzieć, czego nie robić.",
};

export const contact = {
  eyebrow: "Następny krok",
  title: "Nie wiesz, co powinno być kolejnym krokiem w marketingu?",
  lede:
    "Nie musisz mieć gotowego briefu ani listy działań. Na krótkiej rozmowie przyjrzymy się sytuacji i sprawdzimy, gdzie mogę realnie pomóc.",
  cta: cta.primaryAlt,
  note: cta.noteShort,
};

/* ------------------------------------------------------------------ */
/* Dowody: referencje, case study, certyfikaty, artykuły               */
/* (dziś na /wspolprace i w stopce – na stronie głównej wolno je użyć) */
/* ------------------------------------------------------------------ */

export const references = [
  {
    id: "ideo-force",
    company: "Ideo Force",
    website: "https://ideoforce.pl",
    logo: "/logos/ideo-force.svg",
    letterImage: "/referencje/ideo-force-referencje.webp",
    letterPdf: "/referencje/Ela%20Referencje.pdf",
    author: "Joanna Tymowicz",
    position: "Wiceprezeska Zarządu Ideo Force",
    quote:
      "Ela potrafi dobrze łączyć strategiczne spojrzenie na komunikację z jej sprawną realizacją.",
    description:
      "Zwraca uwagę nie tylko na jakość samych treści, ale również na ich spójność z celami biznesowymi, charakterem marki i szerszym kontekstem działań marketingowych.",
  },
  {
    id: "id-group",
    company: "ID Group",
    website: "https://www.idgroup.team",
    logo: "/logos/id-group.png",
    letterImage: "/referencje/id-group-referencje.webp",
    letterPdf: "/referencje/id-group-referencje.pdf",
    author: "Łukasz Szymczak",
    position: "Founder ID Group",
    quote: "Praca z Elą Chabko to nie tylko przyjemność, ale i wewnętrzny spokój.",
    description:
      "Jest całkowicie samodzielna i pokazuje wysoki poziom kompetencji zarówno w pracy hands-on, komunikacji z klientem, przygotowaniu strategii, jak i prowadzeniu projektu całościowo.",
  },
  {
    id: "vaya-medical",
    company: "Vaya Medical",
    website: "https://vaya.com.pl",
    logo: "/logos/vaya-medical.png",
    letterImage: "/referencje/vaya-medical-referencje.webp",
    letterPdf: "/referencje/vaya-medical-referencje.pdf",
    author: "Iwona Sierpińska",
    position: "Co-owner Vaya Medical",
    quote:
      "Cenimy przede wszystkim dobrą organizację, terminowość, samodzielność oraz regularne rekomendacje oparte na wynikach prowadzonych działań.",
    description:
      "Współpraca przebiega sprawnie, a przygotowywane materiały są dopasowane do specyfiki naszej marki i grupy odbiorców.",
  },
];

/** Jedyne opublikowane case study (pełne dane: src/content/caseStudies), z poprawioną typografią. */
export const caseStudy = polishTypography(structuredClone(caseStudies[0]));
export const caseStudyHref = `/wspolprace/${caseStudies[0]?.slug}`;

export const certificates = {
  title: "Certyfikaty i programy",
  lede:
    "Kompetencje rozwijane w obszarze strategii marketingowej, komunikacji, email marketingu i praktycznego wykorzystania AI.",
  items: [
    { label: "LinkedIn Marketing Strategy", href: "https://verify.skilljar.com/c/zak7b7u7mapy" },
    { label: "HubSpot Email Marketing", href: "/certyfikaty/certyfikat%20hubspot.png" },
    { label: "Google + SGH · Umiejętności Jutra AI 2.0", href: "/certyfikaty/umiejetnosci-jutra-ai-2.pdf" },
    { label: "Brand24 + Chatbeat · AI Visibility / GEO", href: "/certyfikaty/ai-visibility-brand24-chatbeat.pdf" },
    { label: "TikTok Academy · Advanced Shop Ads", href: "/certyfikaty/tiktok-advanced-shop-ads.pdf" },
  ],
  /**
   * Odznaki LinkedIn Marketing Labs leżą w repo (src/assets), dziś nieużywane na stronie.
   * Prawdziwe – można je pokazać. 500×500, przezroczyste tło.
   */
  badges: [
    { src: badgeStrategy, alt: "LinkedIn Marketing Labs – Certified Professional: Marketing Strategy" },
    { src: badgeFundamentals, alt: "LinkedIn Marketing Labs – Certified Professional: Marketing Fundamentals" },
    { src: badgeContent, alt: "LinkedIn Marketing Labs – Certified Professional: Content & Creative Design" },
  ],
};

/** Opublikowane artykuły z bazy wiedzy (najnowszy pierwszy). Okładka: post.image. */
export const articles = blogPosts.map((post) => ({
  slug: post.slug,
  href: `/blog/${post.slug}`,
  title: fixText(post.title),
  excerpt: fixText(post.excerpt ?? ""),
  date: post.date,
  readTime: post.readTime,
  category: post.category,
  image: post.image,
}));

export const footer = {
  copyright: `© ${new Date().getFullYear()} Digitilio. Wszystkie prawa zastrzeżone.`,
  links: [
    { label: "Polityka prywatności", href: "/polityka-prywatnosci" },
    { label: "Polityka plików cookies", href: "/polityka-cookies" },
    { label: "Ustawienia cookies", href: "#cookies" },
  ],
};

// Typografia dla tekstów kitu (obiekty powyżej poprawiane w miejscu).
[nav, cta, hero, problem, services, process, about, stats, forWhom, benefits, contact, references, certificates, footer].forEach(
  (block) => polishTypography(block),
);

export { blogPosts, caseStudies };
