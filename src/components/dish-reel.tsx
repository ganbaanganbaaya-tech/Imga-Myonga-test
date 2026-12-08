import { useEffect, useRef, useState } from "react";
import { BY_ID, DISHES, REEL_IDS } from "@/data/menu";

const IDS = [...REEL_IDS];

export function DishReel() {
  const trackRef = useRef<HTMLElement>(null);
  const imgRefs = useRef<Record<string, HTMLImageElement | null>>({});
  const [index, setIndex] = useState(0);
  const indexRef = useRef(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    let smooth = 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const paint = (value: number) => {
      const max = IDS.length - 1;
      const x = Math.min(max, Math.max(0, value * max));
      const i = Math.min(max - 1, Math.floor(x));
      const t = x >= max ? 1 : x - i;
      const shown = t > 0.62 ? i + 1 : t < 0.38 ? i : indexRef.current;
      if (shown !== indexRef.current) {
        indexRef.current = shown;
        setIndex(shown);
      }
      IDS.forEach((id, n) => {
        const el = imgRefs.current[id];
        if (!el) return;
        if (n === i) {
          el.style.opacity = String(1 - t * 0.4);
          el.style.clipPath = "inset(0 0 0 0)";
          el.style.transform = `scale(${1 + t * 0.05})`;
          el.style.zIndex = "1";
        } else if (n === i + 1) {
          el.style.opacity = t < 0.015 ? "0" : "1";
          el.style.clipPath = `inset(0 ${(1 - t) * 100}% 0 0)`;
          el.style.transform = `scale(${1.08 - t * 0.08})`;
          el.style.zIndex = "2";
        } else {
          el.style.opacity = "0";
          el.style.clipPath = "inset(0 0 0 0)";
          el.style.transform = "scale(1.04)";
          el.style.zIndex = "0";
        }
      });
    };

    const tick = () => {
      const rect = track.getBoundingClientRect();
      const near = rect.bottom > -80 && rect.top < window.innerHeight + 80;
      if (!near) {
        frame = requestAnimationFrame(tick);
        return;
      }
      const total = Math.max(track.offsetHeight - window.innerHeight, 1);
      const scrolled = Math.min(Math.max(-rect.top, 0), total);
      const target = scrolled / total;
      smooth += (target - smooth) * (reduce ? 1 : 0.16);
      if (Math.abs(target - smooth) < 0.0008) smooth = target;
      paint(smooth);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  const jump = (i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const total = Math.max(track.offsetHeight - window.innerHeight, 1);
    const top = track.getBoundingClientRect().top + window.scrollY;
    const y = top + (total * i) / (IDS.length - 1);
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  const dish = BY_ID[IDS[index] ?? IDS[0]] ?? DISHES[0];

  return (
    <section id="amtal" ref={trackRef} className="relative bg-ink" style={{ height: `${IDS.length * 100}vh` }}>
      <div className="sticky top-0 h-svh overflow-hidden">
        {IDS.map((id) => {
          const item = BY_ID[id];
          return (
            <img
              key={id}
              ref={(node) => {
                imgRefs.current[id] = node;
              }}
              src={item.image}
              alt={item.name}
              className="absolute inset-0 h-full w-full object-cover"
              style={{ opacity: id === IDS[0] ? 1 : 0 }}
            />
          );
        })}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-ink/30" />
        <div className="reel-ink absolute inset-x-0 top-0 z-10 px-5 pt-24 md:px-10">
          <p className="font-sans text-xs tracking-[0.28em] text-gold uppercase">Хоолны шилжилт</p>
          <p className="mt-2 font-display text-5xl text-hanji md:text-7xl">
            {String(index + 1).padStart(2, "0")}
            <span className="text-mist/70"> / {String(IDS.length).padStart(2, "0")}</span>
          </p>
        </div>
        <div className="reel-ink absolute inset-x-0 bottom-0 z-10 px-5 pb-28 md:px-10 md:pb-16">
          <p className="font-korean text-2xl text-gold">{dish.ko}</p>
          <h2 className="mt-1 max-w-xl font-display text-4xl text-hanji md:text-6xl">{dish.name}</h2>
          <p className="mt-3 max-w-lg text-base leading-relaxed text-mist">{dish.reel}</p>
        </div>
        <div className="absolute top-1/2 right-3 z-10 hidden -translate-y-1/2 flex-col gap-2 md:flex md:right-8">
          {IDS.map((id, i) => (
            <button
              key={id}
              type="button"
              onClick={() => jump(i)}
              aria-label={BY_ID[id].name}
              className={`h-11 w-11 border text-xs ${
                i === index ? "border-gold bg-gold text-ink" : "border-mist/40 text-hanji"
              }`}
            >
              {String(i + 1).padStart(2, "0")}
            </button>
          ))}
        </div>
        <div className="absolute right-5 bottom-8 left-5 z-10 flex gap-2 md:hidden">
          {IDS.map((id, i) => (
            <button
              key={id}
              type="button"
              aria-label={BY_ID[id].name}
              onClick={() => jump(i)}
              className={`h-11 flex-1 ${i === index ? "bg-gold" : "bg-hanji/30"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
