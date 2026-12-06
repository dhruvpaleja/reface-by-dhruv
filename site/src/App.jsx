import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import Lenis from "lenis";
import { useEffect, useRef, useState } from "react";

const ease = [0.22, 1, 0.36, 1];
const SKILL = "https://github.com/dhruvpaleja/ad-sprint-skill";
const REPO = "https://github.com/dhruvpaleja/reface-by-dhruv";
const IOS = "https://apps.apple.com/us/app/bitepal-food-calorie-tracker/id6479529917";
const WORDS = ["11pm snack.", "second dessert.", "“salad.”", "3 cookies."];

const CONCEPTS = [
  {
    id: "saw", name: "Saw that", tint: "bg-[#1d2659]", why: "Their raccoon, doing what the app actually does: noticing. 1 of their 22 live ads leads with it.",
    copy: [
      ["Your raccoon saw that 11pm snack. Snap your food, get the calories in seconds, and let a slightly judgy raccoon keep you honest.", "Get your food buddy"],
      ["Tracking is easier when someone's watching. Ours has a tail.", "Meet your raccoon"],
      ["The calorie app that roasts you, nicely. Snap a meal, see the numbers, keep your streak.", "Try BitePal free"],
    ],
  },
  {
    id: "streak", name: "Streak", tint: "bg-butter", why: "Their 'Duolingo for weight loss' line (4 of 22 ads), shown as a streak instead of said.",
    copy: [
      ["Day 12. The raccoon is proud. Ish. Streaks, daily challenges and a raccoon who notices when you show up.", "Start your streak"],
      ["Duolingo for weight loss? Kind of. Daily challenges, streaks and a raccoon that cares.", "Keep your streak"],
      ["Show up for 12 days. Your raccoon will make it worth it, with outfits.", "Dress up your raccoon"],
    ],
  },
  {
    id: "lie", name: "Nice try", tint: "bg-lav", why: "A short-drama hook for the AI scanner: what you type versus what the photo says.",
    copy: [
      ["POV: you lie to your calorie app. Snap a photo and BitePal reads the plate: calories, carbs, fats and protein.", "Snap your next meal"],
      ["Typed “salad”. The photo said otherwise.", "Scan your meal"],
      ["No more guessing portions. Snap it, check it, go.", "Log meals in seconds"],
    ],
  },
];
const PLACEMENTS = [
  { id: "story", label: "Reels & Stories 9:16", kind: "video" },
  { id: "feed", label: "Feed 4:5 video", kind: "video" },
  { id: "static", label: "Feed 4:5 image", kind: "image" },
];
const file = (c, p) => (p === "static" ? `ads/bitepal-${c}-feed-4x5.jpg` : `ads/bitepal-${c}-${p}.mp4`);

/* ---------- motion helpers ---------- */
function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.1 });
    let id = 0;
    const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]');
      const href = a?.getAttribute("href");
      if (!a || !href || href === "#") return;
      const el = document.querySelector(href);
      if (el) { e.preventDefault(); lenis.scrollTo(el, { offset: -80 }); }
    };
    document.addEventListener("click", onClick);
    return () => { cancelAnimationFrame(id); lenis.destroy(); document.removeEventListener("click", onClick); };
  }, []);
}
function Reveal({ children, delay = 0, className = "", y = 18, as = "div" }) {
  const M = motion[as];
  return (
    <M className={className} initial={{ opacity: 0, y, filter: "blur(8px)" }} whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }} transition={{ duration: 1, delay, ease }}>{children}</M>
  );
}
const pill = "inline-flex items-center justify-center whitespace-nowrap rounded-full font-semibold tracking-[-0.01em] transition duration-300 active:scale-[.97]";

/* ---------- nav ---------- */
function Nav() {
  const [s, setS] = useState(false);
  useEffect(() => { const on = () => setS(window.scrollY > 10); on(); window.addEventListener("scroll", on, { passive: true }); return () => window.removeEventListener("scroll", on); }, []);
  return (
    <motion.header initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}
      className={`fixed inset-x-0 top-7 z-50 transition-[background,box-shadow] duration-300 ${s ? "bg-white/85 shadow-[0_1px_0_rgba(0,0,0,.06)] backdrop-blur-xl" : ""}`}>
      <div className="mx-auto flex h-16 max-w-[1240px] items-center gap-3 px-5 sm:h-[76px] sm:px-8">
        <a href="#top" className="d flex items-center gap-2.5 text-[26px] leading-none tracking-[-0.02em]"><img src="icon.jpg" alt="" className="h-9 w-9 rounded-[10px]" />BitePal</a>
        <span className="hidden text-[15px] text-soft sm:block">ad sprint</span>
        <nav className="ml-auto flex items-center gap-2">
          <a href="#why" className="hidden rounded-full px-4 py-2 text-[15px] font-medium text-soft transition hover:text-ink md:block">Why the raccoon</a>
          <a href="#plan" className="hidden rounded-full px-4 py-2 text-[15px] font-medium text-soft transition hover:text-ink md:block">Test plan</a>
          <a href="#ads" className={`${pill} h-11 bg-ink px-5 text-[15px] text-white hover:-translate-y-0.5`}>See the ads</a>
        </nav>
      </div>
    </motion.header>
  );
}

/* ---------- hero ---------- */
function RotatingWord({ word }) {
  return (
    <span className="relative -mb-[0.14em] inline-block h-[1.06em] overflow-hidden align-top leading-[.96] text-[#e9862f]">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={word} className="inline-flex" initial="hidden" animate="show" exit="exit">
          {word.split("").map((ch, k) => (
            <motion.span key={k} className="inline-block whitespace-pre"
              variants={{ hidden: { y: "105%", opacity: 0, filter: "blur(6px)" }, show: { y: 0, opacity: 1, filter: "blur(0px)" }, exit: { y: "-105%", opacity: 0, filter: "blur(6px)", transition: { duration: 0.24, delay: k * 0.008, ease: "easeIn" } } }}
              transition={{ duration: 0.55, delay: k * 0.024, ease }}>{ch}</motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yAd = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const rAd = useTransform(scrollYProgress, [0, 1], [3, -2]);
  const yRac = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const yText = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI((v) => v + 1), 2500); return () => clearInterval(t); }, []);
  const rise = (k) => ({ initial: { opacity: 0, y: 26, filter: "blur(10px)" }, animate: { opacity: 1, y: 0, filter: "blur(0px)" }, transition: { duration: 1.1, delay: 0.1 + k * 0.1, ease } });
  return (
    <section id="top" ref={ref} className="px-3 pt-[72px] sm:px-6 sm:pt-[88px]">
      <div className="relative mx-auto max-w-[1280px] overflow-hidden rounded-[32px] bg-mint sm:rounded-[48px]">
        <svg aria-hidden viewBox="0 0 1280 260" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 h-[150px] w-full sm:h-[220px]">
          <path d="M0 140 C 160 60 300 70 420 120 S 700 210 860 140 S 1140 40 1280 110 V260 H0Z" fill="#4caf50" />
          <path d="M0 200 C 200 150 360 170 520 200 S 860 250 1040 200 S 1220 170 1280 185 V260 H0Z" fill="#3a9a44" />
        </svg>
        <div className="relative grid grid-cols-[minmax(0,1fr)] items-center gap-6 px-5 pb-[170px] pt-10 sm:px-12 sm:pb-[200px] sm:pt-16 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,.8fr)] lg:gap-10 lg:pb-24 lg:pt-20">
          <motion.div style={{ y: yText }}>
            <motion.p {...rise(0)} className="mb-5 text-[15px] font-medium text-deep sm:text-[16px]">Six finished Meta ads for BitePal, raccoon first</motion.p>
            <h1 className="d text-[clamp(50px,14.4vw,72px)] leading-[0.92] tracking-[-0.03em] sm:text-[clamp(76px,8.6vw,128px)] sm:leading-[0.9]">
              <motion.span className="block" {...rise(1)}>Your raccoon</motion.span>
              <motion.span className="block" {...rise(2)}>saw that</motion.span>
              <motion.span className="block whitespace-nowrap" {...rise(3)}><RotatingWord word={WORDS[i % WORDS.length]} /></motion.span>
            </h1>
            <motion.p {...rise(4)} className="mt-6 max-w-[40ch] text-[17px] leading-[1.5] text-ink/75 sm:text-[19px]">
              17 of BitePal's top 22 Meta ads run the same companion line. Only one puts the raccoon first. These six do: three concepts, cut for Reels, Stories and Feed, built from your own App Store art.
            </motion.p>
            <motion.div {...rise(5)} className="mt-8 grid gap-3 sm:flex">
              <a href="#ads" className={`${pill} h-[56px] bg-ink px-7 text-[17px] text-white hover:-translate-y-0.5`}>Play the ads</a>
              <a href="#plan" className={`${pill} h-[56px] bg-white px-7 text-[17px] hover:-translate-y-0.5`}>See the test plan</a>
            </motion.div>
          </motion.div>
          <div className="relative mx-auto w-full max-w-[330px] lg:max-w-[360px]">
            <motion.div style={{ y: yAd, rotate: rAd }} initial={{ opacity: 0, y: 60, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 1.3, delay: 0.3, ease }}
              className="overflow-hidden rounded-[28px] bg-[#1d2659] shadow-[0_50px_90px_-40px_rgba(20,40,30,.7)]">
              <video src="ads/bitepal-saw-story.mp4" poster="ads/poster-saw.jpg" autoPlay muted loop playsInline aria-label="The Saw that ad, 9:16" className="block aspect-[9/16] w-full object-cover" />
            </motion.div>
            <motion.img style={{ y: yRac }} src="raccoon.png" alt="" initial={{ opacity: 0, scale: 0.4, rotate: -16 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 200, damping: 13, delay: 1 }}
              className="absolute -bottom-10 -left-16 w-[150px] origin-bottom sm:-left-24 sm:w-[190px] [animation:wave_2.6s_ease-in-out_2s_infinite]" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- the ad board ---------- */
function Board() {
  const [c, setC] = useState(0), [p, setP] = useState("story"), [v, setV] = useState(0);
  const C = CONCEPTS[c], P = PLACEMENTS.find((x) => x.id === p), src = file(C.id, p);
  const [primary, headline] = C.copy[v];
  return (
    <section id="ads" className="mx-auto max-w-[1240px] px-5 pt-24 sm:px-8 sm:pt-32">
      <Reveal as="h2" className="d max-w-[14ch] text-[clamp(44px,12vw,58px)] leading-[0.92] tracking-[-0.03em] sm:text-[clamp(60px,6.4vw,96px)]">Pick one. It's ready to upload.</Reveal>
      <Reveal delay={0.08} as="p" className="mt-5 max-w-[56ch] text-[17px] leading-[1.55] text-soft sm:text-[19px]">Three concepts, each cut for Reels and Stories, Feed video and a Feed image, with three copy variants. Every file is final size (1080 × 1920 and 1080 × 1350) and every claim comes from BitePal's own App Store page.</Reveal>

      <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,430px)] lg:gap-14">
        <Reveal className="order-2 lg:order-1">
          <p className="mb-3 text-[14px] font-semibold text-soft">Concept</p>
          <div className="grid gap-3">
            {CONCEPTS.map((x, k) => (
              <button key={x.id} onClick={() => { setC(k); setV(0); }} aria-pressed={c === k}
                className={`group flex items-center gap-4 rounded-[28px] p-4 text-left transition duration-300 sm:p-5 ${c === k ? "bg-ink text-white" : "bg-fog hover:-translate-y-0.5 hover:bg-[#ebebee]"}`}>
                <img src={file(x.id, "static")} alt="" className="h-[84px] w-[67px] shrink-0 rounded-[14px] object-cover" />
                <span className="min-w-0">
                  <span className="d block text-[30px] leading-none tracking-[-0.02em]">{x.name}</span>
                  <span className={`mt-1.5 block text-[14px] leading-[1.45] ${c === k ? "text-white/70" : "text-soft"}`}>{x.why}</span>
                </span>
              </button>
            ))}
          </div>
          <p className="mb-3 mt-8 text-[14px] font-semibold text-soft">Placement</p>
          <div className="flex flex-wrap gap-2">
            {PLACEMENTS.map((x) => (
              <button key={x.id} onClick={() => setP(x.id)} aria-pressed={p === x.id}
                className={`${pill} h-11 px-5 text-[15px] ${p === x.id ? "bg-ink text-white" : "bg-fog hover:bg-[#ebebee]"}`}>{x.label}</button>
            ))}
          </div>
          <p className="mb-3 mt-8 text-[14px] font-semibold text-soft">Copy variant</p>
          <div className="grid gap-2">
            {C.copy.map(([pt, hl], k) => (
              <button key={k} onClick={() => setV(k)} aria-pressed={v === k}
                className={`flex gap-3 rounded-[20px] border p-4 text-left text-[15px] leading-[1.45] transition ${v === k ? "border-ink bg-white" : "border-transparent bg-fog hover:bg-[#ebebee]"}`}>
                <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-[13px] font-bold ${v === k ? "bg-ink text-white" : "bg-white text-soft"}`}>{"ABC"[k]}</span>
                <span><span className="block">{pt}</span><span className="mt-1 block font-semibold">{hl}</span></span>
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="order-1 lg:order-2">
          <div className="lg:sticky lg:top-24">
            <div className="mx-auto max-w-[400px] overflow-hidden rounded-[28px] border border-black/[.07] bg-white shadow-[0_40px_80px_-40px_rgba(0,0,0,.35)]">
              <div className="flex items-center gap-2.5 px-4 py-3">
                <img src="icon.jpg" alt="" className="h-9 w-9 rounded-full" />
                <div className="leading-tight"><b className="text-[14px]">BitePal</b><div className="text-[12px] text-soft">Sponsored</div></div>
              </div>
              <AnimatePresence mode="wait"><motion.p key={`${c}-${v}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="px-4 pb-3 text-[14px] leading-[1.45]">{primary}</motion.p></AnimatePresence>
              <div className={`relative ${C.tint}`}>
                <AnimatePresence mode="wait">
                  <motion.div key={src} initial={{ opacity: 0, scale: 0.98, filter: "blur(8px)" }} animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }} exit={{ opacity: 0 }} transition={{ duration: 0.45, ease }}>
                    {P.kind === "video"
                      ? <video src={src} autoPlay muted loop playsInline controls={false} className={`block w-full object-cover ${p === "story" ? "aspect-[9/16]" : "aspect-[4/5]"}`} aria-label={`${C.name} ad, ${P.label}`} />
                      : <img src={src} alt={`${C.name} ad, ${P.label}`} className="block aspect-[4/5] w-full object-cover" />}
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="flex items-center justify-between gap-3 bg-fog px-4 py-3">
                <div className="min-w-0 leading-tight"><div className="text-[12px] text-soft">apps.apple.com</div><div className="truncate text-[15px] font-semibold">{headline}</div></div>
                <span className="rounded-[8px] bg-[#dfe1e6] px-3.5 py-2 text-[14px] font-semibold">Install now</span>
              </div>
            </div>
            <div className="mx-auto mt-4 flex max-w-[400px] flex-wrap items-center justify-between gap-3">
              <span className="text-[13px] text-soft">{p === "story" ? "1080 × 1920" : "1080 × 1350"} · {P.kind === "video" ? "8 s MP4, made for sound off" : "JPG"}</span>
              <a href={src} download className={`${pill} h-10 bg-ink px-4 text-[14px] text-white hover:-translate-y-0.5`}>Download this file</a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- why the raccoon ---------- */
const SPLIT = [
  { n: 17, label: "Personalised companion", sub: "the same line, in English, Spanish, French and Portuguese", c: "bg-[#c9cbd6]" },
  { n: 4, label: "Stuck? Duolingo for weight loss", sub: "English and Spanish", c: "bg-butter" },
  { n: 1, label: "The sarcastic raccoon", sub: "English, started 23 Nov", c: "bg-[#e9862f]" },
];
function Why() {
  return (
    <section id="why" className="px-3 pt-24 sm:px-6 sm:pt-32">
      <div className="mx-auto max-w-[1280px] rounded-[32px] bg-cream px-5 py-14 sm:rounded-[48px] sm:px-12 sm:py-20">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div>
            <Reveal as="h2" className="d text-[clamp(44px,12vw,58px)] leading-[0.92] tracking-[-0.03em] sm:text-[clamp(56px,5.8vw,88px)]">22 live ads. One raccoon.</Reveal>
            <Reveal delay={0.08} as="p" className="mt-5 max-w-[44ch] text-[17px] leading-[1.55] text-ink/70 sm:text-[18px]">I read BitePal's 22 most-shown active ads in the Meta Ad Library on 5 Dec and grouped them by what they say. The raccoon is the thing people remember from your app and your App Store page, and it leads exactly one ad.</Reveal>
          </div>
          <div className="grid content-center gap-6">
            {SPLIT.map((s, k) => (
              <Reveal key={s.label} delay={k * 0.08}>
                <div className="mb-2 flex items-baseline justify-between gap-4"><span className="text-[17px] font-semibold">{s.label}</span><span className="d text-[40px] leading-none">{s.n}</span></div>
                <div className="h-4 overflow-hidden rounded-full bg-black/[.06]">
                  <motion.div className={`h-full rounded-full ${s.c}`} initial={{ width: 0 }} whileInView={{ width: `${(s.n / 22) * 100}%` }} viewport={{ once: true }} transition={{ duration: 1.4, delay: 0.2 + k * 0.12, ease }} />
                </div>
                <p className="mt-2 text-[14px] text-soft">{s.sub}</p>
              </Reveal>
            ))}
            <p className="text-[13px] text-soft">Source: Meta Ad Library, advertiser BitePal, active ads sorted by impressions, 5 Dec 2026.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- their screens ---------- */
function Screens() {
  const items = Array.from({ length: 20 }, (_, k) => (k % 10) + 1);
  return (
    <section className="pt-24 sm:pt-32" aria-label="BitePal App Store screens">
      <Reveal className="mx-auto mb-8 max-w-[1240px] px-5 sm:px-8"><p className="max-w-[46ch] text-[17px] leading-[1.5] text-soft"><span className="font-semibold text-ink">Built only from what you already ship.</span> Every frame in the ads comes from these App Store screens, the raccoon and your icon. Nothing generated, no claims you don't make.</p></Reveal>
      <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_5%,#000_95%,transparent)]">
        <div className="flex w-max gap-4 pl-4 hover:[animation-play-state:paused]" style={{ animation: "ticker 60s linear infinite" }}>
          {items.map((n, k) => (
            <figure key={k} className="group w-[44vw] shrink-0 overflow-hidden rounded-[28px] bg-mint transition duration-500 hover:-translate-y-2 sm:w-[220px]">
              <img src={`s/ss${n}.jpg`} alt={k < 10 ? `BitePal App Store screen ${n}` : ""} loading="lazy" className="block aspect-[1080/2341] w-full object-cover transition duration-700 group-hover:scale-[1.04]" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- test plan ---------- */
const PLAN = [
  ["Days 1-3", "3 ad sets, one per concept. Each gets its 9:16 video, 4:5 video and 4:5 image with copy A. Broad audience, Advantage+ placements, equal daily budget.", "Spend evenly so each concept gets a fair read"],
  ["Days 4-7", "Pause any ad above 2× the account's median cost per trial. Keep the rest running untouched.", "Cost per trial"],
  ["Days 8-10", "In the winning concept, add copy B and C as new ads in the same ad set.", "Cost per trial, then trial-to-paid"],
  ["Days 11-14", "Translate the winner into Spanish, French and Portuguese, the languages your companion ads already run in. Move budget from the weakest concept.", "Cost per trial by country"],
];
function Plan() {
  return (
    <section id="plan" className="mx-auto max-w-[1240px] px-5 pt-24 sm:px-8 sm:pt-32">
      <Reveal as="h2" className="d max-w-[16ch] text-[clamp(44px,12vw,58px)] leading-[0.92] tracking-[-0.03em] sm:text-[clamp(60px,6.4vw,96px)]">Two weeks to know which one sells.</Reveal>
      <div className="mt-10 grid gap-3">
        {PLAN.map(([when, what, metric], k) => (
          <Reveal key={when} delay={k * 0.06}>
            <div className={`grid grid-cols-[minmax(0,1fr)] gap-3 rounded-[28px] p-6 transition duration-300 hover:-translate-y-0.5 sm:grid-cols-[150px_minmax(0,1fr)_240px] sm:items-center sm:gap-8 sm:p-7 ${["bg-mint", "bg-butter", "bg-lav", "bg-pink"][k]}`}>
              <span className="d text-[34px] leading-none tracking-[-0.02em]">{when}</span>
              <p className="text-[16px] leading-[1.5]">{what}</p>
              <p className="text-[14px] font-semibold text-ink/70 sm:text-right">{metric}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <a href="ads/matrix.csv" download className={`${pill} h-12 bg-ink px-6 text-[15px] text-white hover:-translate-y-0.5`}>Download the matrix (CSV)</a>
        <a href={SKILL} className={`${pill} h-12 bg-fog px-6 text-[15px] hover:-translate-y-0.5`}>How the sprint was built</a>
      </div>
    </section>
  );
}

/* ---------- pipeline + me ---------- */
function Built() {
  return (
    <section className="px-3 pt-24 sm:px-6 sm:pt-32">
      <div className="mx-auto grid max-w-[1280px] grid-cols-[minmax(0,1fr)] gap-10 overflow-hidden rounded-[32px] bg-ink px-5 py-14 text-white sm:rounded-[48px] sm:px-12 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <Reveal as="h2" className="d text-[clamp(40px,11vw,54px)] leading-[0.94] tracking-[-0.03em] sm:text-[clamp(52px,5vw,76px)]">Made like a pipeline, so the next six take an hour.</Reveal>
          <Reveal delay={0.08} as="p" className="mt-5 max-w-[46ch] text-[17px] leading-[1.55] text-white/70">A Claude Code skill pulls the Ad Library, groups ads by message, and writes the concepts. Each ad is an HTML layout in your type and colours, rendered frame by frame to MP4 at 30 fps, so a new hook or a new language is a text change, not a re-edit.</Reveal>
          <Reveal delay={0.14} className="mt-8 flex flex-wrap gap-3">
            <a href={SKILL} className={`${pill} h-12 bg-white px-6 text-[15px] text-ink hover:-translate-y-0.5`}>The skill on GitHub</a>
            <a href={REPO} className={`${pill} h-12 border border-white/30 px-6 text-[15px] hover:-translate-y-0.5`}>This page's code</a>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="self-center rounded-[28px] bg-white/[.06] p-6 sm:p-8">
          <p className="text-[18px] leading-[1.55]">I'm Dhruv. I edit video (2 years), run paid ads and SEO, and build software: 5 years of TypeScript, React and Python, now mostly with coding agents. I'd like to do this for BitePal as the AI-First Creative Producer. Remote, and I can join immediately.</p>
          <a href="https://dhruvpaleja.vercel.app" className={`${pill} mt-6 h-12 bg-mint px-6 text-[15px] text-ink hover:-translate-y-0.5`}>See my work</a>
        </Reveal>
      </div>
    </section>
  );
}

function ConceptStrip() {
  return (
    <div className="fixed inset-x-0 top-0 z-[60] flex h-7 items-center justify-center gap-1.5 border-b border-white/10 bg-[#0b0b0c] px-3 text-center text-[12px] leading-none text-white/80" style={{ fontFamily: "system-ui, sans-serif" }}>
      <span>Concept by <a href="https://dhruvpaleja.vercel.app" className="text-white underline underline-offset-2">Dhruv Paleja</a> &middot; not BitePal&rsquo;s official site</span>
    </div>
  );
}

export default function App() {
  useSmoothScroll();
  return (
    <>
      <ConceptStrip />
      <Nav />
      <main>
        <Hero />
        <Board />
        <Why />
        <Screens />
        <Plan />
        <Built />
      </main>
      <footer className="mx-auto max-w-[1240px] px-5 pb-12 pt-10 text-center text-[13px] leading-[1.6] text-soft sm:px-8">
        Unsolicited concept by <a className="underline underline-offset-2" href="https://dhruvpaleja.vercel.app">Dhruv Paleja</a>, not affiliated with BitePal or Reface. App screens, the raccoon and the icon belong to BitePal. Ratings from the US App Store (4.7, about 59K ratings); "App of the Day" appears on BitePal's own App Store screens. <a className="underline underline-offset-2" href={IOS}>BitePal on the App Store</a>.
      </footer>
    </>
  );
}
