import { useMemo, useState, type FormEvent } from "react";
import { X } from "lucide-react";
import {
  SERVICE_TIMES,
  TABLES,
  VIPS,
  todayISO,
  type Seat,
} from "@/data/menu";
import { usePalace } from "@/store/orders";

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

function isOpen(status: string) {
  return status === "new" || status === "seated";
}

export function FloorPlan() {
  const reserves = usePalace((s) => s.reserves);
  const place = usePalace((s) => s.placeReserve);
  const [date, setDate] = useState(todayISO);
  const [time, setTime] = useState("18:30");
  const [seat, setSeat] = useState<Seat | null>(null);
  const [done, setDone] = useState<string | null>(null);
  const [error, setError] = useState("");

  const busy = useMemo(() => {
    const ids = new Set<string>();
    for (const reserve of reserves) {
      if (!isOpen(reserve.status)) continue;
      if (reserve.date === date && reserve.time === time) ids.add(reserve.seatId);
    }
    return ids;
  }, [date, reserves, time]);

  const openSeat = (next: Seat) => {
    setError("");
    setDone(null);
    setSeat(next);
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!seat) return;
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const bookDate = String(data.get("date") ?? "");
    const bookTime = String(data.get("time") ?? "");
    const guests = Number(data.get("guests") ?? 0);
    const note = String(data.get("note") ?? "").trim();
    if (name.length < 2) return setError("Нэрээ бичнэ үү.");
    if (!/^[0-9+\s-]{8,}$/.test(phone)) return setError("Утасны дугаараа шалгана уу.");
    if (!bookDate || !bookTime) return setError("Өдөр, цагаа сонгоно уу.");
    if (!Number.isFinite(guests) || guests < 1 || guests > seat.seats) {
      return setError(`Зочны тоо 1–${seat.seats}.`);
    }
    const taken = reserves.some(
      (reserve) =>
        isOpen(reserve.status) &&
        reserve.seatId === seat.id &&
        reserve.date === bookDate &&
        reserve.time === bookTime,
    );
    if (taken) return setError("Энэ цагт энэ суудал захиалгатай. Өөр цаг сонгоно уу.");
    setError("");
    const id = place({
      name,
      phone,
      date: bookDate,
      time: bookTime,
      guests,
      seatId: seat.id,
      seatLabel: seat.label,
      kind: seat.kind,
      note,
    });
    setDate(bookDate);
    setTime(bookTime);
    setDone(id);
    setSeat(null);
  };

  return (
    <section id="shiree" className="scroll-mt-20 bg-ink px-5 py-20 text-hanji md:px-12">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs tracking-[0.28em] text-gold uppercase">04 · Заал</p>
        <h2 className="mt-2 font-display text-5xl leading-tight md:text-6xl">Ширээ сонгоод захиал</h2>
        <p className="mt-4 max-w-2xl text-mist">
          Танхимд 12 ширээ, хажууд 4 VIP өрөө. Цагаа сонгоод чөлөөтэй суудлыг дарна. Нэр, утас зөвхөн кассанд харагдана.
        </p>

        <div className="mt-8 flex flex-col gap-3 border border-gold/40 bg-pine p-4 sm:flex-row sm:items-end">
          <label className="grid flex-1 gap-1 text-sm">
            Өдөр
            <input
              type="date"
              value={date}
              min={todayISO()}
              onChange={(event) => setDate(event.target.value)}
              className="h-12 border border-gold/40 bg-ink px-3 text-hanji outline-none focus:border-gold"
            />
          </label>
          <label className="grid flex-1 gap-1 text-sm">
            Цаг
            <select
              value={time}
              onChange={(event) => setTime(event.target.value)}
              className="h-12 border border-gold/40 bg-ink px-3 text-hanji outline-none focus:border-gold"
            >
              {SERVICE_TIMES.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </label>
          <div className="flex gap-4 pb-1 text-sm text-mist">
            <span className="inline-flex items-center gap-2">
              <span className="inline-block size-3 border border-gold" /> Чөлөөтэй
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="inline-block size-3 bg-gold" /> Захиалгатай
            </span>
          </div>
        </div>

        {done ? (
          <div className="mt-4 border border-gold bg-pine px-4 py-4">
            <p className="text-xs tracking-[0.22em] text-gold uppercase">Захиалга бүртгэгдлээ</p>
            <p className="mt-1 font-display text-4xl text-gold">{done}</p>
            <p className="mt-2 text-sm text-mist">Энэ дугаараа хэлээрэй. Баталгааг 7753-0909 дугаараар өгнө.</p>
          </div>
        ) : null}

        <div className="mt-8 grid gap-4 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.8fr)]">
          <div className="floor-room seal-frame">
            <div className="mb-4 flex items-center justify-between gap-3 text-xs tracking-[0.22em] text-gold uppercase">
              <span>Орц</span>
              <span>Танхим · 12 ширээ</span>
            </div>
            <div className="grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-4">
              {TABLES.map((table) => (
                <TableMark
                  key={table.id}
                  seat={table}
                  busy={busy.has(table.id)}
                  onPick={openSeat}
                />
              ))}
            </div>
            <p className="mt-6 text-center text-xs tracking-[0.22em] text-gold/80 uppercase">Гал тогоо</p>
          </div>

          <div id="vip" className="floor-room seal-frame scroll-mt-24">
            <p className="text-xs tracking-[0.22em] text-gold uppercase">VIP жигүүр · 4 өрөө</p>
            <p className="mt-2 text-sm text-mist">Үнэ бичихгүй. Өрөөг урьдчилан захиална.</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {VIPS.map((room) => {
                const held = busy.has(room.id);
                return (
                  <article key={room.id} className="border border-gold/50 p-4">
                    <p className="font-korean text-gold">귀빈실</p>
                    <h3 className="font-display text-3xl">{room.label}</h3>
                    <p className="text-sm text-mist">{room.detail}</p>
                    <p className="mt-2 text-sm">{held ? "Энэ цагт захиалгатай" : "Чөлөөтэй"}</p>
                    <button
                      type="button"
                      onClick={() => openSeat(room)}
                      className="mt-4 h-12 w-full bg-gold text-sm text-ink active:scale-[0.98]"
                    >
                      Захиалах
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {seat ? (
        <div className="fixed inset-0 z-50">
          <button type="button" aria-label="Хаах" className="absolute inset-0 bg-ink/70" onClick={() => setSeat(null)} />
          <div className="absolute inset-x-0 bottom-0 max-h-[92svh] overflow-y-auto bg-hanji p-5 text-ink md:inset-auto md:top-1/2 md:left-1/2 md:w-full md:max-w-md md:-translate-x-1/2 md:-translate-y-1/2 md:p-6">
            <div className="mb-4 flex items-start justify-between gap-3">
              <div>
                <p className="text-xs tracking-[0.22em] text-mute uppercase">{seat.kind === "vip" ? "VIP өрөө" : "Танхим"}</p>
                <h3 className="font-display text-4xl">{seat.label}</h3>
                <p className="text-sm text-mute">
                  {seat.detail} · дээд тал нь {seat.seats} хүн
                </p>
              </div>
              <button type="button" aria-label="Хаах" onClick={() => setSeat(null)} className="grid h-11 w-11 place-items-center">
                <X />
              </button>
            </div>
            <form onSubmit={submit} className="grid gap-3">
              <label className="grid gap-1 text-sm">
                Нэр
                <input name="name" autoComplete="name" className="h-12 border border-line bg-hanji px-3 outline-none focus:border-ink" />
              </label>
              <label className="grid gap-1 text-sm">
                Утас
                <input name="phone" inputMode="tel" autoComplete="tel" placeholder="9911…" className="h-12 border border-line bg-hanji px-3 outline-none focus:border-ink" />
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="grid gap-1 text-sm">
                  Өдөр
                  <input name="date" type="date" defaultValue={date} min={todayISO()} className="h-12 border border-line bg-hanji px-3 outline-none focus:border-ink" />
                </label>
                <label className="grid gap-1 text-sm">
                  Цаг
                  <select name="time" defaultValue={time} className="h-12 border border-line bg-hanji px-3 outline-none focus:border-ink">
                    {SERVICE_TIMES.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <label className="grid gap-1 text-sm">
                Зочин
                <input
                  name="guests"
                  type="number"
                  min={1}
                  max={seat.seats}
                  defaultValue={Math.min(seat.seats, seat.kind === "vip" ? 8 :  seat.seats)}
                  className="h-12 border border-line bg-hanji px-3 outline-none focus:border-ink"
                />
              </label>
              <label className="grid gap-1 text-sm">
                Тэмдэглэл
                <textarea name="note" rows={3} className="border border-line bg-hanji px-3 py-2 outline-none focus:border-ink" />
              </label>
              {error ? <p className="text-sm text-cinnabar">{error}</p> : null}
              <button type="submit" className="h-12 bg-ink text-hanji active:scale-[0.98]">
                Захиалга илгээх
              </button>
            </form>
          </div>
        </div>
      ) : null}
    </section>
  );
}

function TableMark({ seat, busy, onPick }: { seat: Seat; busy: boolean; onPick: (seat: Seat) => void }) {
  const wide = seat.seats >= 6;
  const round = seat.seats <= 2;
  return (
    <div className={cx("relative pt-3 pb-3", wide && "col-span-2")}>
      <span className="pointer-events-none absolute top-0 left-1/2 h-1.5 w-8 -translate-x-1/2 bg-gold/80" />
      <span className="pointer-events-none absolute bottom-0 left-1/2 h-1.5 w-8 -translate-x-1/2 bg-gold/80" />
      {!round ? (
        <>
          <span className="pointer-events-none absolute top-1/2 left-0 h-8 w-1.5 -translate-y-1/2 bg-gold/80" />
          <span className="pointer-events-none absolute top-1/2 right-0 h-8 w-1.5 -translate-y-1/2 bg-gold/80" />
        </>
      ) : null}
      <button
        type="button"
        onClick={() => onPick(seat)}
        className={cx(
          "flex min-h-20 w-full flex-col items-center justify-center border px-2 py-3 text-center active:scale-[0.98]",
          round ? "aspect-square rounded-full" : "rounded-sm",
          busy ? "border-gold bg-gold text-ink" : "border-gold/80 bg-transparent text-gold",
        )}
      >
        <span className="font-display text-3xl leading-none">{seat.label.replace("Ширээ ", "")}</span>
        <span className="mt-1 text-xs tracking-wide uppercase">{seat.seats} хүн</span>
        <span className="mt-1 text-xs">{busy ? "Захиалгатай" : "Захиалах"}</span>
      </button>
    </div>
  );
}
