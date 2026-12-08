import { useEffect, useRef, useState, type ReactNode } from "react";
import { Clock, MapPin, Menu, Phone, X } from "lucide-react";
import { BY_ID, CATS, DISHES, formatTugrik, type Category } from "@/data/menu";
import { DishReel } from "@/components/dish-reel";
import { FloorPlan } from "@/components/floor-plan";
import { usePalace } from "@/store/orders";

const NAV = [
  { id: "amtal", label: "Амт" },
  { id: "tses", label: "Цэс" },
  { id: "shiree", label: "Ширээ" },
  { id: "vip", label: "VIP" },
  { id: "hayag", label: "Хаяг" },
];

const FOOD = DISHES.filter((d) => d.cat !== "drink" && d.cat !== "set");

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("in");
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.16 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={cx("reveal", className)}>
      {children}
    </div>
  );
}

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function PalaceSite() {
  const [solid, setSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [gate, setGate] = useState<"shut" | "gone">("shut");
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    void usePalace.persist.rehydrate();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setSolid(window.scrollY > 28);
      const bar = barRef.current;
      if (!bar) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      bar.style.transform = `scaleX(${p})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const go = (id: string) => {
    setMenuOpen(false);
    scrollToId(id);
  };

  return (
    <div className="bg-hanji text-ink">
      <div ref={barRef} className="fixed top-0 right-0 left-0 z-50 h-0.5 origin-left bg-gold" style={{ transform: "scaleX(0)" }} />
      {gate !== "gone" ? (
        <div className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-ink px-6">
          <div className="seal-frame bg-ink p-3">
            <img src="/seal.png" alt="Имга Мёнга" className="seal-in w-full max-w-sm" />
          </div>
          <p className="mt-8 font-display text-4xl text-hanji">Имга Мёнга</p>
          <button
            type="button"
            onClick={() => setGate("gone")}
            className="mt-6 h-12 border border-gold px-10 text-sm tracking-[0.28em] text-gold uppercase"
          >
            Нээх
          </button>
        </div>
      ) : null}

      <header
        className={cx(
          "fixed top-0 right-0 left-0 z-40 transition-colors duration-300",
          solid || menuOpen ? "bg-ink/95" : "bg-transparent",
        )}
      >
        <div className="dancheong" />
        <div className="flex h-16 items-center justify-between px-4 md:px-8">
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="flex items-center gap-3 text-left">
            <img src="/seal.png" alt="" className="h-11 w-11 object-cover" />
            <span>
              <span className="block font-korean text-sm leading-none text-gold">임가명가</span>
              <span className="mt-1 block font-display text-xl leading-none text-hanji">Имга Мёнга</span>
            </span>
          </button>
          <nav className="hidden items-center gap-6 md:flex">
            {NAV.map((item) => (
              <button key={item.id} type="button" onClick={() => go(item.id)} className="text-sm text-hanji">
                {item.label}
              </button>
            ))}
            <a href="tel:+97677530909" className="border border-gold px-4 py-2 text-sm text-gold">
              7753-0909
            </a>
          </nav>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center text-hanji md:hidden"
            aria-label={menuOpen ? "Цэс хаах" : "Цэс нээх"}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
        {menuOpen ? (
          <div className="flex flex-col gap-1 border-t border-line/20 px-4 py-4 md:hidden">
            {NAV.map((item) => (
              <button key={item.id} type="button" onClick={() => go(item.id)} className="h-12 text-left text-lg text-hanji">
                {item.label}
              </button>
            ))}
          </div>
        ) : null}
      </header>

      <Hero onMenu={() => go("tses")} onTables={() => go("shiree")} />
      <Ticker />
      <DishReel />
      <Story />
      <MenuExperience />
      <FloorPlan />
      <Visit />
      <Footer />
    </div>
  );
}

function Hero({ onMenu, onTables }: { onMenu: () => void; onTables: () => void }) {
  return (
    <section className="relative min-h-svh bg-ink">
      <div className="seal-frame absolute inset-4 md:inset-8">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/media/palace.jpg"
            alt="Шөнийн солонгос ордны дээвэр"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/25" />
        </div>
      </div>
      <div className="relative flex min-h-svh flex-col justify-end px-8 pt-28 pb-16 md:px-16 md:pb-20">
        <img src="/seal.png" alt="" className="mb-5 h-24 w-24 object-cover md:h-28 md:w-28" />
        <p className="text-xs tracking-[0.28em] text-gold uppercase">Улаанбаатар · Emerald Residence · 3-р давхар</p>
        <h1 className="mt-3 font-display text-6xl leading-none text-hanji md:text-8xl">Имга Мёнга</h1>
        <p className="mt-2 font-korean text-3xl text-gold">임가명가</p>
        <div className="mt-5 h-px w-24 bg-gold" />
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-mist">
          Жинхэнэ Солонгос амтыг Монголдоо. Танхимд 12 ширээ, хувийн 4 VIP өрөө. Цэс нь үзэхэд, ширээ нь захиалахад.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button type="button" onClick={onMenu} className="h-12 bg-gold px-6 text-ink active:scale-[0.98]">
            Цэс үзэх
          </button>
          <button type="button" onClick={onTables} className="h-12 border border-gold px-6 text-gold active:scale-[0.98]">
            Ширээ захиалах
          </button>
        </div>
        <p className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-mist">
          <span className="inline-flex items-center gap-2">
            <Clock className="size-4 text-gold" /> Өдөр бүр 11:00–23:00
          </span>
          <span className="inline-flex items-center gap-2">
            <Phone className="size-4 text-gold" /> 7753-0909
          </span>
        </p>
      </div>
    </section>
  );
}

function Ticker() {
  const row = FOOD.map((d) => `${d.ko}  ·  ${d.name}  ·  ${formatTugrik(d.price)}`);
  const loop = [...row, ...row];
  return (
    <div className="overflow-hidden border-y border-line bg-hanji py-3">
      <div className="marquee-track flex gap-8 pr-8">
        {loop.map((label, i) => (
          <span key={`${label}-${i}`} className="text-sm tracking-wide text-brass whitespace-nowrap">
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}

function Story() {
  return (
    <section className="bg-hanji px-5 py-20 md:px-12 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 md:items-center">
        <Reveal>
          <p className="text-xs tracking-[0.28em] text-brass uppercase">01 · Гэрийн амт</p>
          <h2 className="mt-3 font-display text-5xl leading-tight text-ink md:text-6xl">Солонгос амт, Монголд</h2>
          <p className="mt-5 text-base leading-relaxed text-mute">
            Имга Мёнга 2025 оны 1-р сарын 31-нд нээгдсэн. Бяслагтай так кальби, жэюүг, халуун шөл, кимбаб — гэр бүл,
            найз, ганцаараа ирсэн ч нэг ширээнд.
          </p>
          <ul className="mt-6 space-y-3 text-sm text-ink">
            <li>Гэр бүлийн багц — 220 000₮</li>
            <li>Сууж идэх, авч явах, захиалга, TokTok</li>
            <li>Баянмонгол, Emerald Residence, 3-р давхар</li>
          </ul>
        </Reveal>
        <Reveal className="grid gap-6">
          <img src="/media/banchan.jpg" alt="Солонгос хачир ширээн дээр" className="seal-frame aspect-[4/3] w-full object-cover" />
          <img src="/media/gate.jpg" alt="Солонгос ордны данчхон будгаар чимсэн хаалга" className="seal-frame aspect-[16/9] w-full object-cover" />
        </Reveal>
      </div>
    </section>
  );
}

function MenuExperience() {
  const [cat, setCat] = useState<"all" | Category>("all");
  const [viewId, setViewId] = useState(DISHES[1]?.id ?? DISHES[0].id);
  const list = DISHES.filter((dish) => cat === "all" || dish.cat === cat);
  const shown = list.find((dish) => dish.id === viewId) ?? list[0] ?? DISHES[0];

  const view = (id: string) => {
    const dish = BY_ID[id];
    if (!dish) return;
    setCat("all");
    setViewId(id);
    scrollToId("tses");
  };

  return (
    <>
      <section className="bg-pine py-16 text-hanji md:py-24">
        <div className="mb-8 px-5 md:px-12">
          <p className="text-xs tracking-[0.28em] text-gold uppercase">02 · Үзвэр</p>
          <h2 className="mt-2 font-display text-4xl md:text-6xl">Хоол бүрийг ойртуулж харна</h2>
          <p className="mt-3 max-w-xl text-mist">Үнэ харагдана. Эндээс худалдаж авахгүй — ширээнд суугаад захиална.</p>
        </div>
        <div className="flex gap-4 overflow-x-auto px-5 pb-2 snap-x snap-mandatory md:px-12">
          {FOOD.map((dish) => (
            <button
              key={dish.id}
              type="button"
              onClick={() => view(dish.id)}
              className="group relative w-[78vw] shrink-0 snap-start overflow-hidden text-left sm:w-[46vw] lg:w-[28vw]"
            >
              <img src={dish.image} alt="" className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105" />
              <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 p-4">
                <span className="block font-korean text-gold">{dish.ko}</span>
                <span className="mt-1 flex items-end justify-between gap-3">
                  <span className="font-display text-3xl leading-none">{dish.name}</span>
                  <span className="text-sm text-mist">{formatTugrik(dish.price)}</span>
                </span>
              </span>
            </button>
          ))}
        </div>
      </section>

      <section id="tses" className="scroll-mt-20 bg-hanji px-5 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="text-xs tracking-[0.28em] text-brass uppercase">03 · Цэс</p>
            <h2 className="mt-2 font-display text-5xl text-ink md:text-6xl">Өнөөдрийн ширээ</h2>
            <p className="mt-3 max-w-2xl text-mute">
              Гэр бүлийн багц 220 000₮ — рестораны өөрийн зар. Бусад үнэ цэсэнд. Хоол эндээс зарагддаггүй.
            </p>
          </Reveal>
          <div className="mt-8 flex gap-2 overflow-x-auto pb-2">
            {CATS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setCat(item.id)}
                className={cx(
                  "h-11 shrink-0 border-b-2 px-3 text-sm",
                  cat === item.id ? "border-brass text-ink" : "border-transparent text-mute",
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,0.86fr)_minmax(0,1.14fr)] lg:items-start">
            <div key={shown.id} className="rise lg:sticky lg:top-24">
              <div className="seal-frame">
                {shown.cat === "drink" ? (
                  <div className="grid aspect-[4/5] place-items-center bg-pine">
                    <span className="font-korean text-6xl text-gold">{shown.ko}</span>
                  </div>
                ) : (
                  <img src={shown.image} alt={shown.name} className="aspect-[4/5] w-full object-cover" />
                )}
              </div>
              <p className="mt-4 font-korean text-brass">{shown.ko}</p>
              <h3 className="font-display text-5xl leading-none text-ink">{shown.name}</h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-mute">{shown.blurb}</p>
              <p className="mt-4 flex items-baseline justify-between gap-4">
                <span className="font-display text-4xl">{formatTugrik(shown.price)}</span>
                <span className="text-xs tracking-wide text-mute uppercase">{shown.serves}</span>
              </p>
            </div>
            <ul className="border-y border-line">
              {list.map((dish, index) => {
                const on = dish.id === shown.id;
                return (
                  <li key={dish.id} className={cx(on && "bg-paper")}>
                    <button type="button" onClick={() => setViewId(dish.id)} className="flex w-full items-end gap-3 px-2 py-4 text-left">
                      <span className="w-8 font-display text-xl text-brass">{String(index + 1).padStart(2, "0")}</span>
                      <span className="min-w-0">
                        <span className="block font-korean text-sm text-brass">{dish.ko}</span>
                        <span className="block font-display text-2xl leading-tight">{dish.name}</span>
                      </span>
                      <span className="menu-lead mb-2 hidden h-2 min-w-6 flex-1 sm:block" />
                      <span className="shrink-0 font-display text-2xl">{formatTugrik(dish.price)}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

function Visit() {
  return (
    <section id="hayag" className="bg-pine px-5 py-20 text-hanji md:px-12">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
        <Reveal>
          <p className="text-xs tracking-[0.28em] text-gold uppercase">05 · Хаяг</p>
          <h2 className="mt-2 font-display text-5xl">Emerald Residence</h2>
          <ul className="mt-6 space-y-4 text-mist">
            <li className="flex gap-3">
              <MapPin className="mt-1 size-4 shrink-0 text-gold" />
              <span>Баянмонгол хороолол, Хүннү гудамж, Emerald Residence өргөтгөл, 3-р давхар. БЗД, 36-р хороо.</span>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-1 size-4 shrink-0 text-gold" />
              <span>Өдөр бүр 11:00–23:00</span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-1 size-4 shrink-0 text-gold" />
              <a href="tel:+97677530909" className="underline">
                +976 7753-0909
              </a>
            </li>
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="https://maps.app.goo.gl/4VcLZVhiSe1zNY8t9" target="_blank" rel="noreferrer" className="inline-flex h-12 items-center border border-gold px-5 text-gold">
              Газрын зураг
            </a>
            <a href="https://www.facebook.com/imga.myonga.korean.restraurant" target="_blank" rel="noreferrer" className="inline-flex h-12 items-center border border-mist/40 px-5">
              Facebook
            </a>
            <a href="https://www.instagram.com/imga_myonga" target="_blank" rel="noreferrer" className="inline-flex h-12 items-center border border-mist/40 px-5">
              Instagram
            </a>
          </div>
        </Reveal>
        <Reveal>
          <iframe
            title="Имга Мёнга газрын зураг"
            src="https://maps.google.com/maps?q=Emerald+Residence+Bayanzurkh+Ulaanbaatar&z=16&hl=mn&output=embed"
            className="h-80 w-full border-0 md:h-full md:min-h-80"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-ink px-5 py-12 text-mist md:px-12">
      <div className="dancheong mb-8" />
      <div className="mx-auto flex max-w-6xl flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-korean text-gold">임가명가</p>
          <p className="font-display text-3xl text-hanji">Имга Мёнга</p>
        </div>
        <p className="text-sm">Жинхэнэ Солонгос амтыг Монголдоо</p>
      </div>
    </footer>
  );
}
