export type Category = "set" | "hot" | "soup" | "rice" | "grill" | "drink";

export type Dish = {
  id: string;
  name: string;
  ko: string;
  blurb: string;
  reel: string;
  price: number;
  serves: string;
  cat: Category;
  image: string;
};

export const DISHES: Dish[] = [
  {
    id: "family-set",
    name: "Гэр бүлийн багц",
    ko: "패밀리 세트",
    blurb:
      "Амталж шарсан 3 төрлийн мах, шаржигнуур болон соустай тахиа, халуун шөл, кимбаб, 4 аяга будаа, төрөл бүрийн хачир.",
    reel: "Гэр бүлийн багц",
    price: 220_000,
    serves: "Гэр бүл",
    cat: "set",
    image: "/media/galbi.jpg",
  },
  {
    id: "dakgalbi",
    name: "Бяслагтай так кальби",
    ko: "치즈 닭갈비",
    blurb: "Халуун соустай шүүслэг тахиа, сунаж хайлсан бяслаг. Хоёроос гурван хүний хайруул.",
    reel: "Халуун хайруул дээрх тахиа, соус, бяслаг — нэг амьсгалаар солигдоно.",
    price: 48_000,
    serves: "2–3 хүн",
    cat: "hot",
    image: "/media/dakgalbi.jpg",
  },
  {
    id: "jeyuk",
    name: "Бяслагтай жэюүг",
    ko: "치즈 제육",
    blurb: "Зөөлөн гахайн мах, халуун ногоотой соус, сунамтгай бяслаг.",
    reel: "Жэюүгийн гялалзсан соус дараагийн хоол руу гөлгөр нээгдэнэ.",
    price: 44_000,
    serves: "2 хүн",
    cat: "hot",
    image: "/media/jeyuk.jpg",
  },
  {
    id: "galbi",
    name: "Сү кальбижим",
    ko: "소갈비찜",
    blurb: "Удаан жигнэсэн үхрийн хавирга. Соус нь маханд шингэсэн, будаатай иднэ.",
    reel: "Удаан галд зөөлөрсөн хавирга — ширээний гол зоог.",
    price: 56_000,
    serves: "2 хүн",
    cat: "hot",
    image: "/media/galbi.jpg",
  },
  {
    id: "kimchi",
    name: "Кимчи жигэ",
    ko: "김치찌개",
    blurb: "Исгэсэн кимчи, зөөлөн мах, өтгөн халуун шөл. Хүйтэн өдрийн ширээ.",
    reel: "Чулуун савны халуун кимчи жигэ уур савируулан солигдоно.",
    price: 32_000,
    serves: "1–2 хүн",
    cat: "soup",
    image: "/media/kimchi.jpg",
  },
  {
    id: "bone",
    name: "Гахайн ястай шөл",
    ko: "뼈해장국",
    blurb: "Халуун ногоотой өтгөн шөл, ястай мах, төмс. Халуунаар нь.",
    reel: "Ястай шөлний гүн улаан өнгө дараагийн аяганд шилжинэ.",
    price: 32_000,
    serves: "1 хүн",
    cat: "soup",
    image: "/media/bone.jpg",
  },
  {
    id: "bibimbap",
    name: "Бибимбап",
    ko: "비빔밥",
    blurb: "Чулуун саванд өнгө өнгөөрөө өрсөн ногоо, өндөг, мах, кочүжан.",
    reel: "Өнгө өнгөний ногоо нэг саванд нийлж, хоолны эгнээ хаагдана.",
    price: 26_000,
    serves: "1 хүн",
    cat: "rice",
    image: "/media/bibimbap.jpg",
  },
  {
    id: "kimbap",
    name: "Кимбаб",
    ko: "김밥",
    blurb: "Хүүхэд, хөнгөн өлсгөлөн, хамт идэх ширээнд. Шинэхэн ороомог.",
    reel: "Кимбаб",
    price: 20_000,
    serves: "1 хүн",
    cat: "rice",
    image: "/media/kimbap.jpg",
  },
  {
    id: "japchae",
    name: "Чапче",
    ko: "잡채",
    blurb: "Чихэрлэг соустай шилэн гоймон, ногоо, мах. Хувааж идэхэд тохиромжтой.",
    reel: "Чапче",
    price: 24_000,
    serves: "2 хүн",
    cat: "rice",
    image: "/media/japchae.jpg",
  },
  {
    id: "samgyeopsal",
    name: "Самгёпсаль",
    ko: "삼겹살",
    blurb: "Ширээн дээр шарсан гахайн хэвлий. Ногоон навч, сармис, ссамжантай.",
    reel: "Самгёпсаль",
    price: 42_000,
    serves: "2 хүн",
    cat: "grill",
    image: "/media/samgyeopsal.jpg",
  },
  {
    id: "soju",
    name: "Сожү",
    ko: "소주",
    blurb: "Ширээний халуун хоолтой хамт. Нэг шил.",
    reel: "Сожү",
    price: 18_000,
    serves: "1 шил",
    cat: "drink",
    image: "/media/hall.jpg",
  },
  {
    id: "makgeolli",
    name: "Макколи",
    ko: "막걸리",
    blurb: "Бага зэрэг амтлаг, булингартай цагаан будааны дарс.",
    reel: "Макколи",
    price: 26_000,
    serves: "1 сав",
    cat: "drink",
    image: "/media/hall.jpg",
  },
];

export const BY_ID: Record<string, Dish> = Object.fromEntries(DISHES.map((d) => [d.id, d]));

export const REEL_IDS = ["dakgalbi", "jeyuk", "galbi", "kimchi", "bone", "bibimbap"] as const;

export const CATS: { id: "all" | Category; label: string }[] = [
  { id: "all", label: "Бүгд" },
  { id: "set", label: "Багц" },
  { id: "hot", label: "Халуун" },
  { id: "soup", label: "Шөл" },
  { id: "rice", label: "Будаа" },
  { id: "grill", label: "Шарсан" },
  { id: "drink", label: "Уух зүйл" },
];

export type SeatKind = "table" | "vip";

export type Seat = {
  id: string;
  label: string;
  detail: string;
  seats: number;
  kind: SeatKind;
};

export const TABLES: Seat[] = [
  { id: "t1", label: "Ширээ 1", detail: "Цонхны дэргэд", seats: 2, kind: "table" },
  { id: "t2", label: "Ширээ 2", detail: "Цонхны дэргэд", seats: 2, kind: "table" },
  { id: "t3", label: "Ширээ 3", detail: "Танхимын гол", seats: 4, kind: "table" },
  { id: "t4", label: "Ширээ 4", detail: "Танхимын гол", seats: 4, kind: "table" },
  { id: "t5", label: "Ширээ 5", detail: "Танхимын гол", seats: 4, kind: "table" },
  { id: "t6", label: "Ширээ 6", detail: "Танхимын гол", seats: 4, kind: "table" },
  { id: "t7", label: "Ширээ 7", detail: "Танхимын гол", seats: 4, kind: "table" },
  { id: "t8", label: "Ширээ 8", detail: "Урт ширээ", seats: 6, kind: "table" },
  { id: "t9", label: "Ширээ 9", detail: "Урт ширээ", seats: 6, kind: "table" },
  { id: "t10", label: "Ширээ 10", detail: "Гал тогооны тал", seats: 4, kind: "table" },
  { id: "t11", label: "Ширээ 11", detail: "Ганцаар", seats: 2, kind: "table" },
  { id: "t12", label: "Ширээ 12", detail: "Ганцаар", seats: 2, kind: "table" },
];

export const VIPS: Seat[] = [
  { id: "v1", label: "VIP 1", detail: "12 хүний өрөө", seats: 12, kind: "vip" },
  { id: "v2", label: "VIP 2", detail: "14 хүний өрөө", seats: 14, kind: "vip" },
  { id: "v3", label: "VIP 3", detail: "14 хүний өрөө", seats: 14, kind: "vip" },
  { id: "v4", label: "VIP 4", detail: "18 хүний өрөө · дээд тал нь 20", seats: 20, kind: "vip" },
];

export const SEATS: Seat[] = [...TABLES, ...VIPS];

export const SEAT_BY_ID: Record<string, Seat> = Object.fromEntries(SEATS.map((seat) => [seat.id, seat]));

export function formatTugrik(amount: number) {
  const text = Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return `${text}₮`;
}

export function cartTotal(cart: Record<string, number>) {
  return Object.entries(cart).reduce((sum, [id, qty]) => sum + (BY_ID[id]?.price ?? 0) * qty, 0);
}

export function cartCount(cart: Record<string, number>) {
  return Object.values(cart).reduce((sum, qty) => sum + qty, 0);
}

export function todayISO() {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 10);
}

export const SERVICE_TIMES = Array.from({ length: (23 * 60 - 11 * 60) / 30 + 1 }, (_, i) => {
  const m = 11 * 60 + i * 30;
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
});
