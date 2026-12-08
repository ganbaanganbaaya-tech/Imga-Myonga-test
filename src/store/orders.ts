import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { SeatKind } from "@/data/menu";

export type Cart = Record<string, number>;

export type TicketStatus = "new" | "seated" | "done" | "cancelled";

export type SavedOrder = {
  id: string;
  name: string;
  phone: string;
  when: string;
  mode: "dine" | "takeaway";
  lines: { id: string; name: string; qty: number; price: number }[];
  total: number;
  status: TicketStatus;
  at: string;
};

export type SavedReserve = {
  id: string;
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  seatId: string;
  seatLabel: string;
  kind: SeatKind;
  note: string;
  status: TicketStatus;
  at: string;
};

type State = {
  cart: Cart;
  orders: SavedOrder[];
  reserves: SavedReserve[];
  add: (id: string) => void;
  sub: (id: string) => void;
  clear: () => void;
  placeOrder: (order: Omit<SavedOrder, "id" | "at" | "status">) => string;
  placeReserve: (reserve: Omit<SavedReserve, "id" | "at" | "status">) => string;
  setOrderStatus: (id: string, status: TicketStatus) => void;
  setReserveStatus: (id: string, status: TicketStatus) => void;
};

function code() {
  return `IM-${Math.floor(1000 + Math.random() * 9000)}`;
}

export const usePalace = create<State>()(
  persist(
    (set) => ({
      cart: {},
      orders: [],
      reserves: [],
      add: (id) =>
        set((s) => ({ cart: { ...s.cart, [id]: (s.cart[id] ?? 0) + 1 } })),
      sub: (id) =>
        set((s) => {
          const next = { ...s.cart };
          const qty = (next[id] ?? 0) - 1;
          if (qty <= 0) delete next[id];
          else next[id] = qty;
          return { cart: next };
        }),
      clear: () => set({ cart: {} }),
      placeOrder: (order) => {
        const id = code();
        const next: SavedOrder = { ...order, id, status: "new", at: new Date().toISOString() };
        set((s) => ({
          cart: {},
          orders: [next, ...s.orders].slice(0, 40),
        }));
        return id;
      },
      placeReserve: (reserve) => {
        const id = code();
        const next: SavedReserve = { ...reserve, id, status: "new", at: new Date().toISOString() };
        set((s) => ({
          reserves: [next, ...s.reserves].slice(0, 80),
        }));
        return id;
      },
      setOrderStatus: (id, status) =>
        set((s) => ({
          orders: s.orders.map((order) => (order.id === id ? { ...order, status } : order)),
        })),
      setReserveStatus: (id, status) =>
        set((s) => ({
          reserves: s.reserves.map((reserve) => (reserve.id === id ? { ...reserve, status } : reserve)),
        })),
    }),
    { name: "imga-myonga-v2", skipHydration: true },
  ),
);
