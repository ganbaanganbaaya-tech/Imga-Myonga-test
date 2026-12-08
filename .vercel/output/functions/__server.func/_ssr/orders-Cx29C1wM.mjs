import { n as create, t as persist } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/orders-Cx29C1wM.js
function code() {
	return `IM-${Math.floor(1e3 + Math.random() * 9e3)}`;
}
var usePalace = create()(persist((set) => ({
	cart: {},
	orders: [],
	reserves: [],
	add: (id) => set((s) => ({ cart: {
		...s.cart,
		[id]: (s.cart[id] ?? 0) + 1
	} })),
	sub: (id) => set((s) => {
		const next = { ...s.cart };
		const qty = (next[id] ?? 0) - 1;
		if (qty <= 0) delete next[id];
		else next[id] = qty;
		return { cart: next };
	}),
	clear: () => set({ cart: {} }),
	placeOrder: (order) => {
		const id = code();
		const next = {
			...order,
			id,
			status: "new",
			at: (/* @__PURE__ */ new Date()).toISOString()
		};
		set((s) => ({
			cart: {},
			orders: [next, ...s.orders].slice(0, 40)
		}));
		return id;
	},
	placeReserve: (reserve) => {
		const id = code();
		const next = {
			...reserve,
			id,
			status: "new",
			at: (/* @__PURE__ */ new Date()).toISOString()
		};
		set((s) => ({ reserves: [next, ...s.reserves].slice(0, 80) }));
		return id;
	},
	setOrderStatus: (id, status) => set((s) => ({ orders: s.orders.map((order) => order.id === id ? {
		...order,
		status
	} : order) })),
	setReserveStatus: (id, status) => set((s) => ({ reserves: s.reserves.map((reserve) => reserve.id === id ? {
		...reserve,
		status
	} : reserve) }))
}), {
	name: "imga-myonga-v2",
	skipHydration: true
}));
//#endregion
export { usePalace as t };
