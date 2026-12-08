import { useEffect, useMemo, useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { DESK_PIN, DESK_SESSION } from "@/data/desk";
import { usePalace, type TicketStatus } from "@/store/orders";

export const Route = createFileRoute("/kass")({
  head: () => ({
    meta: [
      { title: "Имга Касс — захиалгын хяналт" },
      { name: "description", content: "Имга Мёнга рестораны ширээ, VIP захиалгыг хянах тусдаа самбар." },
    ],
  }),
  component: KassDesk,
});

const STATUS: { id: TicketStatus | "all"; label: string }[] = [
  { id: "all", label: "Бүгд" },
  { id: "new", label: "Шинэ" },
  { id: "seated", label: "Суусан" },
  { id: "done", label: "Дууссан" },
  { id: "cancelled", label: "Цуцалсан" },
];

function KassDesk() {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState<TicketStatus | "all">("new");
  const reserves = usePalace((s) => s.reserves);
  const setReserveStatus = usePalace((s) => s.setReserveStatus);

  useEffect(() => {
    const pull = () => {
      void usePalace.persist.rehydrate();
    };
    pull();
    if (sessionStorage.getItem(DESK_SESSION) === "1") setOpen(true);
    const onStorage = (event: StorageEvent) => {
      if (event.key === "imga-myonga-v2") pull();
    };
    window.addEventListener("storage", onStorage);
    window.addEventListener("focus", pull);
    const timer = window.setInterval(pull, 2500);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("focus", pull);
      window.clearInterval(timer);
    };
  }, []);

  const unlock = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const entered = String(new FormData(event.currentTarget).get("pin") ?? "").trim();
    if (entered !== DESK_PIN) {
      setError("Код буруу байна.");
      return;
    }
    sessionStorage.setItem(DESK_SESSION, "1");
    setOpen(true);
    setError("");
  };

  const lock = () => {
    sessionStorage.removeItem(DESK_SESSION);
    setOpen(false);
  };

  const rows = useMemo(() => {
    return reserves
      .filter((item) => filter === "all" || item.status === filter)
      .slice()
      .sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`));
  }, [filter, reserves]);

  const fresh = reserves.filter((item) => item.status === "new").length;

  return (
    <main className="min-h-svh bg-hanji text-ink">
      <header className="bg-ink text-hanji">
        <div className="dancheong" />
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-5">
          <div>
            <p className="text-xs tracking-[0.28em] text-gold uppercase">Тусдаа самбар</p>
            <h1 className="font-display text-4xl leading-none">Имга Касс</h1>
            <p className="mt-2 text-sm text-gold">Код {DESK_PIN}</p>
          </div>
          <div className="flex items-center gap-2">
            {open ? (
              <button type="button" onClick={lock} className="h-11 border border-gold/50 px-4 text-sm text-gold">
                Хаах
              </button>
            ) : null}
            <Link to="/" className="inline-flex h-11 items-center border border-gold px-4 text-sm text-gold">
              Ресторан
            </Link>
          </div>
        </div>
      </header>

      {open ? (
        <div className="mx-auto max-w-5xl px-5 py-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <p className="font-display text-5xl leading-none">{fresh}</p>
            <p className="text-sm text-mute">шинэ захиалга хүлээж байна</p>
          </div>
          <div className="mt-6 flex gap-2 overflow-x-auto">
            {STATUS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                className={`h-11 shrink-0 px-4 text-sm ${filter === item.id ? "bg-ink text-hanji" : "border border-line text-ink"}`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {rows.length === 0 ? (
              <li className="py-10 text-sm text-mute">Энэ шүүлтүүрт захиалга алга. Зочин ширээ сонгоход энд гарна.</li>
            ) : (
              rows.map((item) => (
                <li key={item.id} className="grid gap-3 py-5 md:grid-cols-[9rem_minmax(0,1fr)_auto] md:items-start">
                  <div>
                    <p className="font-display text-3xl text-brass">{item.time}</p>
                    <p className="text-sm text-mute">{item.date}</p>
                  </div>
                  <div>
                    <p className="font-display text-3xl">{item.seatLabel}</p>
                    <p className="text-sm text-mute">
                      {item.kind === "vip" ? "VIP" : "Танхим"} · {item.guests} хүн · {item.id}
                    </p>
                    <p className="mt-2">{item.name}</p>
                    <a href={`tel:${item.phone}`} className="text-sm text-brass underline">
                      {item.phone}
                    </a>
                    {item.note ? <p className="mt-2 text-sm text-mute">{item.note}</p> : null}
                  </div>
                  <StatusRow value={item.status} onChange={(status) => setReserveStatus(item.id, status)} />
                </li>
              ))
            )}
          </ul>
        </div>
      ) : (
        <form onSubmit={unlock} className="mx-auto grid max-w-sm gap-4 px-5 pt-16 text-center">
          <div className="seal-frame mx-auto grid h-36 w-36 place-items-center bg-ink text-gold">
            <span>
              <span className="block text-xs tracking-[0.28em] uppercase">Код</span>
              <span className="mt-1 block font-display text-5xl leading-none">{DESK_PIN}</span>
            </span>
          </div>
          <h2 className="font-display text-5xl">Касс нээх</h2>
          <p className="text-sm text-mute">Энэ код зөвхөн кассын самбар дээр. Зочдын сайт харахгүй.</p>
          <input
            name="pin"
            inputMode="numeric"
            autoComplete="off"
            aria-label="Кассын код"
            placeholder={DESK_PIN}
            className="h-14 border border-line bg-hanji px-4 text-center font-display text-3xl tracking-[0.4em] text-ink outline-none focus:border-brass"
          />
          {error ? <p className="text-sm text-cinnabar">{error}</p> : null}
          <button type="submit" className="h-12 bg-ink text-hanji">
            Нээх
          </button>
        </form>
      )}
    </main>
  );
}

function StatusRow({ value, onChange }: { value: TicketStatus; onChange: (status: TicketStatus) => void }) {
  const actions = STATUS.filter((item) => item.id !== "all");
  return (
    <div className="flex flex-wrap gap-2 md:justify-end">
      {actions.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => onChange(item.id as TicketStatus)}
          className={`h-11 px-3 text-sm ${value === item.id ? "bg-ink text-hanji" : "border border-line text-ink"}`}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
