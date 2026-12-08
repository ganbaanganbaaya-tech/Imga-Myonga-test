import { i as __toESM } from "../_runtime.mjs";
import { q as require_react, x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as usePalace } from "./orders-Cx29C1wM.mjs";
import { a as MapPin, i as Menu, o as Clock, r as Phone, t as X } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CBKTizEt.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var DISHES = [
	{
		id: "family-set",
		name: "Гэр бүлийн багц",
		ko: "패밀리 세트",
		blurb: "Амталж шарсан 3 төрлийн мах, шаржигнуур болон соустай тахиа, халуун шөл, кимбаб, 4 аяга будаа, төрөл бүрийн хачир.",
		reel: "Гэр бүлийн багц",
		price: 22e4,
		serves: "Гэр бүл",
		cat: "set",
		image: "/media/galbi.jpg"
	},
	{
		id: "dakgalbi",
		name: "Бяслагтай так кальби",
		ko: "치즈 닭갈비",
		blurb: "Халуун соустай шүүслэг тахиа, сунаж хайлсан бяслаг. Хоёроос гурван хүний хайруул.",
		reel: "Халуун хайруул дээрх тахиа, соус, бяслаг — нэг амьсгалаар солигдоно.",
		price: 48e3,
		serves: "2–3 хүн",
		cat: "hot",
		image: "/media/dakgalbi.jpg"
	},
	{
		id: "jeyuk",
		name: "Бяслагтай жэюүг",
		ko: "치즈 제육",
		blurb: "Зөөлөн гахайн мах, халуун ногоотой соус, сунамтгай бяслаг.",
		reel: "Жэюүгийн гялалзсан соус дараагийн хоол руу гөлгөр нээгдэнэ.",
		price: 44e3,
		serves: "2 хүн",
		cat: "hot",
		image: "/media/jeyuk.jpg"
	},
	{
		id: "galbi",
		name: "Сү кальбижим",
		ko: "소갈비찜",
		blurb: "Удаан жигнэсэн үхрийн хавирга. Соус нь маханд шингэсэн, будаатай иднэ.",
		reel: "Удаан галд зөөлөрсөн хавирга — ширээний гол зоог.",
		price: 56e3,
		serves: "2 хүн",
		cat: "hot",
		image: "/media/galbi.jpg"
	},
	{
		id: "kimchi",
		name: "Кимчи жигэ",
		ko: "김치찌개",
		blurb: "Исгэсэн кимчи, зөөлөн мах, өтгөн халуун шөл. Хүйтэн өдрийн ширээ.",
		reel: "Чулуун савны халуун кимчи жигэ уур савируулан солигдоно.",
		price: 32e3,
		serves: "1–2 хүн",
		cat: "soup",
		image: "/media/kimchi.jpg"
	},
	{
		id: "bone",
		name: "Гахайн ястай шөл",
		ko: "뼈해장국",
		blurb: "Халуун ногоотой өтгөн шөл, ястай мах, төмс. Халуунаар нь.",
		reel: "Ястай шөлний гүн улаан өнгө дараагийн аяганд шилжинэ.",
		price: 32e3,
		serves: "1 хүн",
		cat: "soup",
		image: "/media/bone.jpg"
	},
	{
		id: "bibimbap",
		name: "Бибимбап",
		ko: "비빔밥",
		blurb: "Чулуун саванд өнгө өнгөөрөө өрсөн ногоо, өндөг, мах, кочүжан.",
		reel: "Өнгө өнгөний ногоо нэг саванд нийлж, хоолны эгнээ хаагдана.",
		price: 26e3,
		serves: "1 хүн",
		cat: "rice",
		image: "/media/bibimbap.jpg"
	},
	{
		id: "kimbap",
		name: "Кимбаб",
		ko: "김밥",
		blurb: "Хүүхэд, хөнгөн өлсгөлөн, хамт идэх ширээнд. Шинэхэн ороомог.",
		reel: "Кимбаб",
		price: 2e4,
		serves: "1 хүн",
		cat: "rice",
		image: "/media/kimbap.jpg"
	},
	{
		id: "japchae",
		name: "Чапче",
		ko: "잡채",
		blurb: "Чихэрлэг соустай шилэн гоймон, ногоо, мах. Хувааж идэхэд тохиромжтой.",
		reel: "Чапче",
		price: 24e3,
		serves: "2 хүн",
		cat: "rice",
		image: "/media/japchae.jpg"
	},
	{
		id: "samgyeopsal",
		name: "Самгёпсаль",
		ko: "삼겹살",
		blurb: "Ширээн дээр шарсан гахайн хэвлий. Ногоон навч, сармис, ссамжантай.",
		reel: "Самгёпсаль",
		price: 42e3,
		serves: "2 хүн",
		cat: "grill",
		image: "/media/samgyeopsal.jpg"
	},
	{
		id: "soju",
		name: "Сожү",
		ko: "소주",
		blurb: "Ширээний халуун хоолтой хамт. Нэг шил.",
		reel: "Сожү",
		price: 18e3,
		serves: "1 шил",
		cat: "drink",
		image: "/media/hall.jpg"
	},
	{
		id: "makgeolli",
		name: "Макколи",
		ko: "막걸리",
		blurb: "Бага зэрэг амтлаг, булингартай цагаан будааны дарс.",
		reel: "Макколи",
		price: 26e3,
		serves: "1 сав",
		cat: "drink",
		image: "/media/hall.jpg"
	}
];
var BY_ID = Object.fromEntries(DISHES.map((d) => [d.id, d]));
var REEL_IDS = [
	"dakgalbi",
	"jeyuk",
	"galbi",
	"kimchi",
	"bone",
	"bibimbap"
];
var CATS = [
	{
		id: "all",
		label: "Бүгд"
	},
	{
		id: "set",
		label: "Багц"
	},
	{
		id: "hot",
		label: "Халуун"
	},
	{
		id: "soup",
		label: "Шөл"
	},
	{
		id: "rice",
		label: "Будаа"
	},
	{
		id: "grill",
		label: "Шарсан"
	},
	{
		id: "drink",
		label: "Уух зүйл"
	}
];
var TABLES = [
	{
		id: "t1",
		label: "Ширээ 1",
		detail: "Цонхны дэргэд",
		seats: 2,
		kind: "table"
	},
	{
		id: "t2",
		label: "Ширээ 2",
		detail: "Цонхны дэргэд",
		seats: 2,
		kind: "table"
	},
	{
		id: "t3",
		label: "Ширээ 3",
		detail: "Танхимын гол",
		seats: 4,
		kind: "table"
	},
	{
		id: "t4",
		label: "Ширээ 4",
		detail: "Танхимын гол",
		seats: 4,
		kind: "table"
	},
	{
		id: "t5",
		label: "Ширээ 5",
		detail: "Танхимын гол",
		seats: 4,
		kind: "table"
	},
	{
		id: "t6",
		label: "Ширээ 6",
		detail: "Танхимын гол",
		seats: 4,
		kind: "table"
	},
	{
		id: "t7",
		label: "Ширээ 7",
		detail: "Танхимын гол",
		seats: 4,
		kind: "table"
	},
	{
		id: "t8",
		label: "Ширээ 8",
		detail: "Урт ширээ",
		seats: 6,
		kind: "table"
	},
	{
		id: "t9",
		label: "Ширээ 9",
		detail: "Урт ширээ",
		seats: 6,
		kind: "table"
	},
	{
		id: "t10",
		label: "Ширээ 10",
		detail: "Гал тогооны тал",
		seats: 4,
		kind: "table"
	},
	{
		id: "t11",
		label: "Ширээ 11",
		detail: "Ганцаар",
		seats: 2,
		kind: "table"
	},
	{
		id: "t12",
		label: "Ширээ 12",
		detail: "Ганцаар",
		seats: 2,
		kind: "table"
	}
];
var VIPS = [
	{
		id: "v1",
		label: "VIP 1",
		detail: "12 хүний өрөө",
		seats: 12,
		kind: "vip"
	},
	{
		id: "v2",
		label: "VIP 2",
		detail: "14 хүний өрөө",
		seats: 14,
		kind: "vip"
	},
	{
		id: "v3",
		label: "VIP 3",
		detail: "14 хүний өрөө",
		seats: 14,
		kind: "vip"
	},
	{
		id: "v4",
		label: "VIP 4",
		detail: "18 хүний өрөө · дээд тал нь 20",
		seats: 20,
		kind: "vip"
	}
];
var SEATS = [...TABLES, ...VIPS];
Object.fromEntries(SEATS.map((seat) => [seat.id, seat]));
function formatTugrik(amount) {
	return `${Math.round(amount).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")}₮`;
}
function todayISO() {
	const now = /* @__PURE__ */ new Date();
	return (/* @__PURE__ */ new Date(now.getTime() - now.getTimezoneOffset() * 6e4)).toISOString().slice(0, 10);
}
var SERVICE_TIMES = Array.from({ length: 25 }, (_, i) => {
	const m = 660 + i * 30;
	return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
});
var IDS = [...REEL_IDS];
function DishReel() {
	const trackRef = (0, import_react.useRef)(null);
	const imgRefs = (0, import_react.useRef)({});
	const [index, setIndex] = (0, import_react.useState)(0);
	const indexRef = (0, import_react.useRef)(0);
	(0, import_react.useEffect)(() => {
		const track = trackRef.current;
		if (!track) return;
		let frame = 0;
		let smooth = 0;
		const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		const paint = (value) => {
			const max = IDS.length - 1;
			const x = Math.min(max, Math.max(0, value * max));
			const i = Math.min(max - 1, Math.floor(x));
			const t = x >= max ? 1 : x - i;
			const shown = t > .62 ? i + 1 : t < .38 ? i : indexRef.current;
			if (shown !== indexRef.current) {
				indexRef.current = shown;
				setIndex(shown);
			}
			IDS.forEach((id, n) => {
				const el = imgRefs.current[id];
				if (!el) return;
				if (n === i) {
					el.style.opacity = String(1 - t * .4);
					el.style.clipPath = "inset(0 0 0 0)";
					el.style.transform = `scale(${1 + t * .05})`;
					el.style.zIndex = "1";
				} else if (n === i + 1) {
					el.style.opacity = t < .015 ? "0" : "1";
					el.style.clipPath = `inset(0 ${(1 - t) * 100}% 0 0)`;
					el.style.transform = `scale(${1.08 - t * .08})`;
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
			if (!(rect.bottom > -80 && rect.top < window.innerHeight + 80)) {
				frame = requestAnimationFrame(tick);
				return;
			}
			const total = Math.max(track.offsetHeight - window.innerHeight, 1);
			const target = Math.min(Math.max(-rect.top, 0), total) / total;
			smooth += (target - smooth) * (reduce ? 1 : .16);
			if (Math.abs(target - smooth) < 8e-4) smooth = target;
			paint(smooth);
			frame = requestAnimationFrame(tick);
		};
		frame = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(frame);
	}, []);
	const jump = (i) => {
		const track = trackRef.current;
		if (!track) return;
		const total = Math.max(track.offsetHeight - window.innerHeight, 1);
		const y = track.getBoundingClientRect().top + window.scrollY + total * i / (IDS.length - 1);
		window.scrollTo({
			top: y,
			behavior: "smooth"
		});
	};
	const dish = BY_ID[IDS[index] ?? IDS[0]] ?? DISHES[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "amtal",
		ref: trackRef,
		className: "relative bg-ink",
		style: { height: `${IDS.length * 100}vh` },
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "sticky top-0 h-svh overflow-hidden",
			children: [
				IDS.map((id) => {
					const item = BY_ID[id];
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						ref: (node) => {
							imgRefs.current[id] = node;
						},
						src: item.image,
						alt: item.name,
						className: "absolute inset-0 h-full w-full object-cover",
						style: { opacity: id === IDS[0] ? 1 : 0 }
					}, id);
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-ink/30" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "reel-ink absolute inset-x-0 top-0 z-10 px-5 pt-24 md:px-10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-sans text-xs tracking-[0.28em] text-gold uppercase",
						children: "Хоолны шилжилт"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 font-display text-5xl text-hanji md:text-7xl",
						children: [String(index + 1).padStart(2, "0"), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-mist/70",
							children: [" / ", String(IDS.length).padStart(2, "0")]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "reel-ink absolute inset-x-0 bottom-0 z-10 px-5 pb-28 md:px-10 md:pb-16",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-korean text-2xl text-gold",
							children: dish.ko
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-1 max-w-xl font-display text-4xl text-hanji md:text-6xl",
							children: dish.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 max-w-lg text-base leading-relaxed text-mist",
							children: dish.reel
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute top-1/2 right-3 z-10 hidden -translate-y-1/2 flex-col gap-2 md:flex md:right-8",
					children: IDS.map((id, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => jump(i),
						"aria-label": BY_ID[id].name,
						className: `h-11 w-11 border text-xs ${i === index ? "border-gold bg-gold text-ink" : "border-mist/40 text-hanji"}`,
						children: String(i + 1).padStart(2, "0")
					}, id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute right-5 bottom-8 left-5 z-10 flex gap-2 md:hidden",
					children: IDS.map((id, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": BY_ID[id].name,
						onClick: () => jump(i),
						className: `h-11 flex-1 ${i === index ? "bg-gold" : "bg-hanji/30"}`
					}, id))
				})
			]
		})
	});
}
function cx$1(...parts) {
	return parts.filter(Boolean).join(" ");
}
function isOpen(status) {
	return status === "new" || status === "seated";
}
function FloorPlan() {
	const reserves = usePalace((s) => s.reserves);
	const place = usePalace((s) => s.placeReserve);
	const [date, setDate] = (0, import_react.useState)(todayISO);
	const [time, setTime] = (0, import_react.useState)("18:30");
	const [seat, setSeat] = (0, import_react.useState)(null);
	const [done, setDone] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)("");
	const busy = (0, import_react.useMemo)(() => {
		const ids = /* @__PURE__ */ new Set();
		for (const reserve of reserves) {
			if (!isOpen(reserve.status)) continue;
			if (reserve.date === date && reserve.time === time) ids.add(reserve.seatId);
		}
		return ids;
	}, [
		date,
		reserves,
		time
	]);
	const openSeat = (next) => {
		setError("");
		setDone(null);
		setSeat(next);
	};
	const submit = (event) => {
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
		if (!Number.isFinite(guests) || guests < 1 || guests > seat.seats) return setError(`Зочны тоо 1–${seat.seats}.`);
		if (reserves.some((reserve) => isOpen(reserve.status) && reserve.seatId === seat.id && reserve.date === bookDate && reserve.time === bookTime)) return setError("Энэ цагт энэ суудал захиалгатай. Өөр цаг сонгоно уу.");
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
			note
		});
		setDate(bookDate);
		setTime(bookTime);
		setDone(id);
		setSeat(null);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "shiree",
		className: "scroll-mt-20 bg-ink px-5 py-20 text-hanji md:px-12",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs tracking-[0.28em] text-gold uppercase",
					children: "04 · Заал"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-2 font-display text-5xl leading-tight md:text-6xl",
					children: "Ширээ сонгоод захиал"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-2xl text-mist",
					children: "Танхимд 12 ширээ, хажууд 4 VIP өрөө. Цагаа сонгоод чөлөөтэй суудлыг дарна. Нэр, утас зөвхөн кассанд харагдана."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 flex flex-col gap-3 border border-gold/40 bg-pine p-4 sm:flex-row sm:items-end",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "grid flex-1 gap-1 text-sm",
							children: ["Өдөр", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "date",
								value: date,
								min: todayISO(),
								onChange: (event) => setDate(event.target.value),
								className: "h-12 border border-gold/40 bg-ink px-3 text-hanji outline-none focus:border-gold"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "grid flex-1 gap-1 text-sm",
							children: ["Цаг", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: time,
								onChange: (event) => setTime(event.target.value),
								className: "h-12 border border-gold/40 bg-ink px-3 text-hanji outline-none focus:border-gold",
								children: SERVICE_TIMES.map((slot) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: slot,
									children: slot
								}, slot))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-4 pb-1 text-sm text-mist",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block size-3 border border-gold" }), " Чөлөөтэй"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block size-3 bg-gold" }), " Захиалгатай"]
							})]
						})
					]
				}),
				done ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 border border-gold bg-pine px-4 py-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs tracking-[0.22em] text-gold uppercase",
							children: "Захиалга бүртгэгдлээ"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 font-display text-4xl text-gold",
							children: done
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-mist",
							children: "Энэ дугаараа хэлээрэй. Баталгааг 7753-0909 дугаараар өгнө."
						})
					]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 grid gap-4 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.8fr)]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "floor-room seal-frame",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-4 flex items-center justify-between gap-3 text-xs tracking-[0.22em] text-gold uppercase",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Орц" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Танхим · 12 ширээ" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-4",
								children: TABLES.map((table) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableMark, {
									seat: table,
									busy: busy.has(table.id),
									onPick: openSeat
								}, table.id))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-6 text-center text-xs tracking-[0.22em] text-gold/80 uppercase",
								children: "Гал тогоо"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						id: "vip",
						className: "floor-room seal-frame scroll-mt-24",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs tracking-[0.22em] text-gold uppercase",
								children: "VIP жигүүр · 4 өрөө"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-mist",
								children: "Үнэ бичихгүй. Өрөөг урьдчилан захиална."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1",
								children: VIPS.map((room) => {
									const held = busy.has(room.id);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
										className: "border border-gold/50 p-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-korean text-gold",
												children: "귀빈실"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "font-display text-3xl",
												children: room.label
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-mist",
												children: room.detail
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-2 text-sm",
												children: held ? "Энэ цагт захиалгатай" : "Чөлөөтэй"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => openSeat(room),
												className: "mt-4 h-12 w-full bg-gold text-sm text-ink active:scale-[0.98]",
												children: "Захиалах"
											})
										]
									}, room.id);
								})
							})
						]
					})]
				})
			]
		}), seat ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "fixed inset-0 z-50",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"aria-label": "Хаах",
				className: "absolute inset-0 bg-ink/70",
				onClick: () => setSeat(null)
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute inset-x-0 bottom-0 max-h-[92svh] overflow-y-auto bg-hanji p-5 text-ink md:inset-auto md:top-1/2 md:left-1/2 md:w-full md:max-w-md md:-translate-x-1/2 md:-translate-y-1/2 md:p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-4 flex items-start justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs tracking-[0.22em] text-mute uppercase",
							children: seat.kind === "vip" ? "VIP өрөө" : "Танхим"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-4xl",
							children: seat.label
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-mute",
							children: [
								seat.detail,
								" · дээд тал нь ",
								seat.seats,
								" хүн"
							]
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": "Хаах",
						onClick: () => setSeat(null),
						className: "grid h-11 w-11 place-items-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: submit,
					className: "grid gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "grid gap-1 text-sm",
							children: ["Нэр", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								name: "name",
								autoComplete: "name",
								className: "h-12 border border-line bg-hanji px-3 outline-none focus:border-ink"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "grid gap-1 text-sm",
							children: ["Утас", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								name: "phone",
								inputMode: "tel",
								autoComplete: "tel",
								placeholder: "9911…",
								className: "h-12 border border-line bg-hanji px-3 outline-none focus:border-ink"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "grid gap-1 text-sm",
								children: ["Өдөр", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									name: "date",
									type: "date",
									defaultValue: date,
									min: todayISO(),
									className: "h-12 border border-line bg-hanji px-3 outline-none focus:border-ink"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "grid gap-1 text-sm",
								children: ["Цаг", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									name: "time",
									defaultValue: time,
									className: "h-12 border border-line bg-hanji px-3 outline-none focus:border-ink",
									children: SERVICE_TIMES.map((slot) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: slot,
										children: slot
									}, slot))
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "grid gap-1 text-sm",
							children: ["Зочин", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								name: "guests",
								type: "number",
								min: 1,
								max: seat.seats,
								defaultValue: Math.min(seat.seats, seat.kind === "vip" ? 8 : seat.seats),
								className: "h-12 border border-line bg-hanji px-3 outline-none focus:border-ink"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "grid gap-1 text-sm",
							children: ["Тэмдэглэл", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								name: "note",
								rows: 3,
								className: "border border-line bg-hanji px-3 py-2 outline-none focus:border-ink"
							})]
						}),
						error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-cinnabar",
							children: error
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							className: "h-12 bg-ink text-hanji active:scale-[0.98]",
							children: "Захиалга илгээх"
						})
					]
				})]
			})]
		}) : null]
	});
}
function TableMark({ seat, busy, onPick }) {
	const wide = seat.seats >= 6;
	const round = seat.seats <= 2;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cx$1("relative pt-3 pb-3", wide && "col-span-2"),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "pointer-events-none absolute top-0 left-1/2 h-1.5 w-8 -translate-x-1/2 bg-gold/80" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "pointer-events-none absolute bottom-0 left-1/2 h-1.5 w-8 -translate-x-1/2 bg-gold/80" }),
			!round ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "pointer-events-none absolute top-1/2 left-0 h-8 w-1.5 -translate-y-1/2 bg-gold/80" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "pointer-events-none absolute top-1/2 right-0 h-8 w-1.5 -translate-y-1/2 bg-gold/80" })] }) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => onPick(seat),
				className: cx$1("flex min-h-20 w-full flex-col items-center justify-center border px-2 py-3 text-center active:scale-[0.98]", round ? "aspect-square rounded-full" : "rounded-sm", busy ? "border-gold bg-gold text-ink" : "border-gold/80 bg-transparent text-gold"),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-display text-3xl leading-none",
						children: seat.label.replace("Ширээ ", "")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "mt-1 text-xs tracking-wide uppercase",
						children: [seat.seats, " хүн"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-1 text-xs",
						children: busy ? "Захиалгатай" : "Захиалах"
					})
				]
			})
		]
	});
}
var NAV = [
	{
		id: "amtal",
		label: "Амт"
	},
	{
		id: "tses",
		label: "Цэс"
	},
	{
		id: "shiree",
		label: "Ширээ"
	},
	{
		id: "vip",
		label: "VIP"
	},
	{
		id: "hayag",
		label: "Хаяг"
	}
];
var FOOD = DISHES.filter((d) => d.cat !== "drink" && d.cat !== "set");
function cx(...parts) {
	return parts.filter(Boolean).join(" ");
}
function useReveal() {
	const ref = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const el = ref.current;
		if (!el) return;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			el.classList.add("in");
			return;
		}
		const io = new IntersectionObserver(([entry]) => {
			if (entry?.isIntersecting) {
				el.classList.add("in");
				io.disconnect();
			}
		}, { threshold: .16 });
		io.observe(el);
		return () => io.disconnect();
	}, []);
	return ref;
}
function Reveal({ children, className }) {
	const ref = useReveal();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref,
		className: cx("reveal", className),
		children
	});
}
function scrollToId(id) {
	document.getElementById(id)?.scrollIntoView({
		behavior: "smooth",
		block: "start"
	});
}
function PalaceSite() {
	const [solid, setSolid] = (0, import_react.useState)(false);
	const [menuOpen, setMenuOpen] = (0, import_react.useState)(false);
	const [gate, setGate] = (0, import_react.useState)("shut");
	const barRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		usePalace.persist.rehydrate();
	}, []);
	(0, import_react.useEffect)(() => {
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
	(0, import_react.useEffect)(() => {
		document.body.style.overflow = menuOpen ? "hidden" : "";
		return () => {
			document.body.style.overflow = "";
		};
	}, [menuOpen]);
	const go = (id) => {
		setMenuOpen(false);
		scrollToId(id);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-hanji text-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				ref: barRef,
				className: "fixed top-0 right-0 left-0 z-50 h-0.5 origin-left bg-gold",
				style: { transform: "scaleX(0)" }
			}),
			gate !== "gone" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed inset-0 z-[70] flex flex-col items-center justify-center bg-ink px-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "seal-frame bg-ink p-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/seal.png",
							alt: "Имга Мёнга",
							className: "seal-in w-full max-w-sm"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-8 font-display text-4xl text-hanji",
						children: "Имга Мёнга"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setGate("gone"),
						className: "mt-6 h-12 border border-gold px-10 text-sm tracking-[0.28em] text-gold uppercase",
						children: "Нээх"
					})
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: cx("fixed top-0 right-0 left-0 z-40 transition-colors duration-300", solid || menuOpen ? "bg-ink/95" : "bg-transparent"),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dancheong" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex h-16 items-center justify-between px-4 md:px-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => window.scrollTo({
									top: 0,
									behavior: "smooth"
								}),
								className: "flex items-center gap-3 text-left",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: "/seal.png",
									alt: "",
									className: "h-11 w-11 object-cover"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block font-korean text-sm leading-none text-gold",
									children: "임가명가"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 block font-display text-xl leading-none text-hanji",
									children: "Имга Мёнга"
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
								className: "hidden items-center gap-6 md:flex",
								children: [NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => go(item.id),
									className: "text-sm text-hanji",
									children: item.label
								}, item.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "tel:+97677530909",
									className: "border border-gold px-4 py-2 text-sm text-gold",
									children: "7753-0909"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "grid h-11 w-11 place-items-center text-hanji md:hidden",
								"aria-label": menuOpen ? "Цэс хаах" : "Цэс нээх",
								onClick: () => setMenuOpen((v) => !v),
								children: menuOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {})
							})
						]
					}),
					menuOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-col gap-1 border-t border-line/20 px-4 py-4 md:hidden",
						children: NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => go(item.id),
							className: "h-12 text-left text-lg text-hanji",
							children: item.label
						}, item.id))
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {
				onMenu: () => go("tses"),
				onTables: () => go("shiree")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ticker, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DishReel, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Story, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuExperience, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FloorPlan, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Visit, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
}
function Hero({ onMenu, onTables }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "relative min-h-svh bg-ink",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "seal-frame absolute inset-4 md:inset-8",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute inset-0 overflow-hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: "/media/palace.jpg",
					alt: "Шөнийн солонгос ордны дээвэр",
					className: "absolute inset-0 h-full w-full object-cover"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/25" })]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative flex min-h-svh flex-col justify-end px-8 pt-28 pb-16 md:px-16 md:pb-20",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: "/seal.png",
					alt: "",
					className: "mb-5 h-24 w-24 object-cover md:h-28 md:w-28"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs tracking-[0.28em] text-gold uppercase",
					children: "Улаанбаатар · Emerald Residence · 3-р давхар"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-3 font-display text-6xl leading-none text-hanji md:text-8xl",
					children: "Имга Мёнга"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 font-korean text-3xl text-gold",
					children: "임가명가"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-5 h-px w-24 bg-gold" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-5 max-w-xl text-lg leading-relaxed text-mist",
					children: "Жинхэнэ Солонгос амтыг Монголдоо. Танхимд 12 ширээ, хувийн 4 VIP өрөө. Цэс нь үзэхэд, ширээ нь захиалахад."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 flex flex-col gap-3 sm:flex-row",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onMenu,
						className: "h-12 bg-gold px-6 text-ink active:scale-[0.98]",
						children: "Цэс үзэх"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onTables,
						className: "h-12 border border-gold px-6 text-gold active:scale-[0.98]",
						children: "Ширээ захиалах"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-mist",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-4 text-gold" }), " Өдөр бүр 11:00–23:00"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "size-4 text-gold" }), " 7753-0909"]
					})]
				})
			]
		})]
	});
}
function Ticker() {
	const row = FOOD.map((d) => `${d.ko}  ·  ${d.name}  ·  ${formatTugrik(d.price)}`);
	const loop = [...row, ...row];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "overflow-hidden border-y border-line bg-hanji py-3",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "marquee-track flex gap-8 pr-8",
			children: loop.map((label, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-sm tracking-wide text-brass whitespace-nowrap",
				children: label
			}, `${label}-${i}`))
		})
	});
}
function Story() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "bg-hanji px-5 py-20 md:px-12 md:py-28",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-6xl gap-10 md:grid-cols-2 md:items-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs tracking-[0.28em] text-brass uppercase",
					children: "01 · Гэрийн амт"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-3 font-display text-5xl leading-tight text-ink md:text-6xl",
					children: "Солонгос амт, Монголд"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-5 text-base leading-relaxed text-mute",
					children: "Имга Мёнга 2025 оны 1-р сарын 31-нд нээгдсэн. Бяслагтай так кальби, жэюүг, халуун шөл, кимбаб — гэр бүл, найз, ганцаараа ирсэн ч нэг ширээнд."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-6 space-y-3 text-sm text-ink",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Гэр бүлийн багц — 220 000₮" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Сууж идэх, авч явах, захиалга, TokTok" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Баянмонгол, Emerald Residence, 3-р давхар" })
					]
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
				className: "grid gap-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: "/media/banchan.jpg",
					alt: "Солонгос хачир ширээн дээр",
					className: "seal-frame aspect-[4/3] w-full object-cover"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: "/media/gate.jpg",
					alt: "Солонгос ордны данчхон будгаар чимсэн хаалга",
					className: "seal-frame aspect-[16/9] w-full object-cover"
				})]
			})]
		})
	});
}
function MenuExperience() {
	const [cat, setCat] = (0, import_react.useState)("all");
	const [viewId, setViewId] = (0, import_react.useState)(DISHES[1]?.id ?? DISHES[0].id);
	const list = DISHES.filter((dish) => cat === "all" || dish.cat === cat);
	const shown = list.find((dish) => dish.id === viewId) ?? list[0] ?? DISHES[0];
	const view = (id) => {
		if (!BY_ID[id]) return;
		setCat("all");
		setViewId(id);
		scrollToId("tses");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "bg-pine py-16 text-hanji md:py-24",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-8 px-5 md:px-12",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs tracking-[0.28em] text-gold uppercase",
					children: "02 · Үзвэр"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-2 font-display text-4xl md:text-6xl",
					children: "Хоол бүрийг ойртуулж харна"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 max-w-xl text-mist",
					children: "Үнэ харагдана. Эндээс худалдаж авахгүй — ширээнд суугаад захиална."
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex gap-4 overflow-x-auto px-5 pb-2 snap-x snap-mandatory md:px-12",
			children: FOOD.map((dish) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => view(dish.id),
				className: "group relative w-[78vw] shrink-0 snap-start overflow-hidden text-left sm:w-[46vw] lg:w-[28vw]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: dish.image,
						alt: "",
						className: "aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "absolute inset-x-0 bottom-0 p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block font-korean text-gold",
							children: dish.ko
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "mt-1 flex items-end justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display text-3xl leading-none",
								children: dish.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm text-mist",
								children: formatTugrik(dish.price)
							})]
						})]
					})
				]
			}, dish.id))
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "tses",
		className: "scroll-mt-20 bg-hanji px-5 py-20 md:px-12 md:py-28",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs tracking-[0.28em] text-brass uppercase",
						children: "03 · Цэс"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-2 font-display text-5xl text-ink md:text-6xl",
						children: "Өнөөдрийн ширээ"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-2xl text-mute",
						children: "Гэр бүлийн багц 220 000₮ — рестораны өөрийн зар. Бусад үнэ цэсэнд. Хоол эндээс зарагддаггүй."
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-8 flex gap-2 overflow-x-auto pb-2",
					children: CATS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setCat(item.id),
						className: cx("h-11 shrink-0 border-b-2 px-3 text-sm", cat === item.id ? "border-brass text-ink" : "border-transparent text-mute"),
						children: item.label
					}, item.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 grid gap-10 lg:grid-cols-[minmax(0,0.86fr)_minmax(0,1.14fr)] lg:items-start",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rise lg:sticky lg:top-24",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "seal-frame",
								children: shown.cat === "drink" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid aspect-[4/5] place-items-center bg-pine",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-korean text-6xl text-gold",
										children: shown.ko
									})
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: shown.image,
									alt: shown.name,
									className: "aspect-[4/5] w-full object-cover"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 font-korean text-brass",
								children: shown.ko
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-5xl leading-none text-ink",
								children: shown.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 max-w-md text-sm leading-relaxed text-mute",
								children: shown.blurb
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-4 flex items-baseline justify-between gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-display text-4xl",
									children: formatTugrik(shown.price)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs tracking-wide text-mute uppercase",
									children: shown.serves
								})]
							})
						]
					}, shown.id), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "border-y border-line",
						children: list.map((dish, index) => {
							const on = dish.id === shown.id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								className: cx(on && "bg-paper"),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setViewId(dish.id),
									className: "flex w-full items-end gap-3 px-2 py-4 text-left",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "w-8 font-display text-xl text-brass",
											children: String(index + 1).padStart(2, "0")
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block font-korean text-sm text-brass",
												children: dish.ko
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block font-display text-2xl leading-tight",
												children: dish.name
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "menu-lead mb-2 hidden h-2 min-w-6 flex-1 sm:block" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "shrink-0 font-display text-2xl",
											children: formatTugrik(dish.price)
										})
									]
								})
							}, dish.id);
						})
					})]
				})
			]
		})
	})] });
}
function Visit() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "hayag",
		className: "bg-pine px-5 py-20 text-hanji md:px-12",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-6xl gap-8 md:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs tracking-[0.28em] text-gold uppercase",
					children: "05 · Хаяг"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-2 font-display text-5xl",
					children: "Emerald Residence"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-6 space-y-4 text-mist",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "mt-1 size-4 shrink-0 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Баянмонгол хороолол, Хүннү гудамж, Emerald Residence өргөтгөл, 3-р давхар. БЗД, 36-р хороо." })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "mt-1 size-4 shrink-0 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Өдөр бүр 11:00–23:00" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "mt-1 size-4 shrink-0 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "tel:+97677530909",
								className: "underline",
								children: "+976 7753-0909"
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "https://maps.app.goo.gl/4VcLZVhiSe1zNY8t9",
							target: "_blank",
							rel: "noreferrer",
							className: "inline-flex h-12 items-center border border-gold px-5 text-gold",
							children: "Газрын зураг"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "https://www.facebook.com/imga.myonga.korean.restraurant",
							target: "_blank",
							rel: "noreferrer",
							className: "inline-flex h-12 items-center border border-mist/40 px-5",
							children: "Facebook"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "https://www.instagram.com/imga_myonga",
							target: "_blank",
							rel: "noreferrer",
							className: "inline-flex h-12 items-center border border-mist/40 px-5",
							children: "Instagram"
						})
					]
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
				title: "Имга Мёнга газрын зураг",
				src: "https://maps.google.com/maps?q=Emerald+Residence+Bayanzurkh+Ulaanbaatar&z=16&hl=mn&output=embed",
				className: "h-80 w-full border-0 md:h-full md:min-h-80",
				loading: "lazy",
				referrerPolicy: "no-referrer-when-downgrade"
			}) })]
		})
	});
}
function Footer() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "bg-ink px-5 py-12 text-mist md:px-12",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dancheong mb-8" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-6xl flex-col gap-2 md:flex-row md:items-end md:justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-korean text-gold",
				children: "임가명가"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-3xl text-hanji",
				children: "Имга Мёнга"
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm",
				children: "Жинхэнэ Солонгос амтыг Монголдоо"
			})]
		})]
	});
}
var SplitComponent = PalaceSite;
//#endregion
export { SplitComponent as component };
