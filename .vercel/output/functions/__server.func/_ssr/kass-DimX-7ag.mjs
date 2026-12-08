import { i as __toESM } from "../_runtime.mjs";
import { q as require_react, x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as usePalace } from "./orders-Cx29C1wM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/kass-DimX-7ag.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var DESK_PIN = "0909";
var DESK_SESSION = "imga-desk-open";
var STATUS = [
	{
		id: "all",
		label: "Бүгд"
	},
	{
		id: "new",
		label: "Шинэ"
	},
	{
		id: "seated",
		label: "Суусан"
	},
	{
		id: "done",
		label: "Дууссан"
	},
	{
		id: "cancelled",
		label: "Цуцалсан"
	}
];
function KassDesk() {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [filter, setFilter] = (0, import_react.useState)("new");
	const reserves = usePalace((s) => s.reserves);
	const setReserveStatus = usePalace((s) => s.setReserveStatus);
	(0, import_react.useEffect)(() => {
		const pull = () => {
			usePalace.persist.rehydrate();
		};
		pull();
		if (sessionStorage.getItem("imga-desk-open") === "1") setOpen(true);
		const onStorage = (event) => {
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
	const unlock = (event) => {
		event.preventDefault();
		if (String(new FormData(event.currentTarget).get("pin") ?? "").trim() !== "0909") {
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
	const rows = (0, import_react.useMemo)(() => {
		return reserves.filter((item) => filter === "all" || item.status === filter).slice().sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`));
	}, [filter, reserves]);
	const fresh = reserves.filter((item) => item.status === "new").length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "min-h-svh bg-hanji text-ink",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "bg-ink text-hanji",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dancheong" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs tracking-[0.28em] text-gold uppercase",
						children: "Тусдаа самбар"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-4xl leading-none",
						children: "Имга Касс"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-sm text-gold",
						children: ["Код ", DESK_PIN]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: lock,
						className: "h-11 border border-gold/50 px-4 text-sm text-gold",
						children: "Хаах"
					}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex h-11 items-center border border-gold px-4 text-sm text-gold",
						children: "Ресторан"
					})]
				})]
			})]
		}), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-5xl px-5 py-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-end justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-5xl leading-none",
						children: fresh
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-mute",
						children: "шинэ захиалга хүлээж байна"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6 flex gap-2 overflow-x-auto",
					children: STATUS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setFilter(item.id),
						className: `h-11 shrink-0 px-4 text-sm ${filter === item.id ? "bg-ink text-hanji" : "border border-line text-ink"}`,
						children: item.label
					}, item.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-6 divide-y divide-line border-y border-line",
					children: rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "py-10 text-sm text-mute",
						children: "Энэ шүүлтүүрт захиалга алга. Зочин ширээ сонгоход энд гарна."
					}) : rows.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "grid gap-3 py-5 md:grid-cols-[9rem_minmax(0,1fr)_auto] md:items-start",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-3xl text-brass",
								children: item.time
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-mute",
								children: item.date
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-display text-3xl",
									children: item.seatLabel
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm text-mute",
									children: [
										item.kind === "vip" ? "VIP" : "Танхим",
										" · ",
										item.guests,
										" хүн · ",
										item.id
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2",
									children: item.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: `tel:${item.phone}`,
									className: "text-sm text-brass underline",
									children: item.phone
								}),
								item.note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm text-mute",
									children: item.note
								}) : null
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusRow, {
								value: item.status,
								onChange: (status) => setReserveStatus(item.id, status)
							})
						]
					}, item.id))
				})
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: unlock,
			className: "mx-auto grid max-w-sm gap-4 px-5 pt-16 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "seal-frame mx-auto grid h-36 w-36 place-items-center bg-ink text-gold",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-xs tracking-[0.28em] uppercase",
						children: "Код"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-1 block font-display text-5xl leading-none",
						children: DESK_PIN
					})] })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-5xl",
					children: "Касс нээх"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-mute",
					children: "Энэ код зөвхөн кассын самбар дээр. Зочдын сайт харахгүй."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					name: "pin",
					inputMode: "numeric",
					autoComplete: "off",
					"aria-label": "Кассын код",
					placeholder: DESK_PIN,
					className: "h-14 border border-line bg-hanji px-4 text-center font-display text-3xl tracking-[0.4em] text-ink outline-none focus:border-brass"
				}),
				error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-cinnabar",
					children: error
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					className: "h-12 bg-ink text-hanji",
					children: "Нээх"
				})
			]
		})]
	});
}
function StatusRow({ value, onChange }) {
	const actions = STATUS.filter((item) => item.id !== "all");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex flex-wrap gap-2 md:justify-end",
		children: actions.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: () => onChange(item.id),
			className: `h-11 px-3 text-sm ${value === item.id ? "bg-ink text-hanji" : "border border-line text-ink"}`,
			children: item.label
		}, item.id))
	});
}
//#endregion
export { KassDesk as component };
