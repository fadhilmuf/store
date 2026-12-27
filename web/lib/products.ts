export const CATEGORIES = [
  { slug: "kimonos", label: "Kimono" },
  { slug: "apparel", label: "Apparel" },
  { slug: "craft", label: "Sashiko Craft" },
] as const;

export type Product = {
  id: string;
  category: (typeof CATEGORIES)[number]["slug"];
  name: string;
  /** null = harga belum ditentukan. */
  price: number | null;
  color?: { name: string; hex: string };
  sizes: string[];
  /** Foto di katalog dan keranjang. Kosong = kotak foto dibiarkan kosong. */
  cover?: string;
  /** Foto di halaman produk, urut dari atas. */
  images: { src: string; alt: string }[];
};

const CLOTHING = ["S", "M", "L", "XL"];
const ONE_SIZE = ["Satu ukuran"];

const ripple = "/produk/ripple-trench";
const kuro = "/produk/kuro-haori";

export const PRODUCTS: Product[] = [
  {
    id: "kuro-haori",
    category: "kimonos",
    name: "Sashiko Classic Kuro Haori",
    price: 2_800_000,
    color: { name: "Sumi Black", hex: "#09090b" },
    sizes: ["S", "M", "L", "XL", "XXL"],
    cover: `${kuro}/8.jpg`,
    images: [
      { src: `${kuro}/1.jpg`, alt: "Haori dipakai, tampak depan dari dekat" },
      { src: `${kuro}/8.jpg`, alt: "Haori digantung di hanger" },
      { src: `${kuro}/3.jpg`, alt: "Haori dipakai dengan rok hitam panjang" },
      { src: `${kuro}/7.jpg`, alt: "Haori dipakai, tampak belakang" },
      { src: `${kuro}/5.jpg`, alt: "Haori dipakai sambil berjalan membawa tas" },
      { src: `${kuro}/6.jpg`, alt: "Haori dipakai, tampak samping" },
      { src: `${kuro}/2.jpg`, alt: "Haori dipakai sambil memegang rok" },
      { src: `${kuro}/4.jpg`, alt: "Haori dipakai sambil duduk di kursi kayu" },
    ],
  },
  {
    id: "ripple-trench",
    category: "kimonos",
    name: "Sashiko Ripple Trench Jacket",
    price: 2_500_000,
    color: { name: "Indigo", hex: "#1b2a47" },
    sizes: ["S", "M", "L", "XL"],
    cover: `${ripple}/4.jpg`,
    images: [
      { src: `${ripple}/2.jpg`, alt: "Jaket dipakai, tampak depan" },
      { src: `${ripple}/4.jpg`, alt: "Detail kerah dan ikat pinggang jaket" },
      { src: `${ripple}/1.jpg`, alt: "Jaket dipakai, tangan di saku" },
      { src: `${ripple}/3.jpg`, alt: "Jaket dipakai, tampak belakang" },
    ],
  },
  // Fotonya contoh buatan AI. Ganti dengan foto barang asli, dan isi price, sebelum mulai jualan.
  {
    id: "oversized-tee",
    category: "apparel",
    name: "Oversized Tee",
    price: null,
    sizes: CLOTHING,
    cover: "/produk/oversized-tee/1.jpg",
    images: [{ src: "/produk/oversized-tee/1.jpg", alt: "Kaos hitam dengan tambalan indigo di saku" }],
  },
  {
    id: "heavyweight-shirt",
    category: "apparel",
    name: "Heavyweight Shirt",
    price: null,
    sizes: CLOTHING,
    cover: "/produk/heavyweight-shirt/1.jpg",
    images: [{ src: "/produk/heavyweight-shirt/1.jpg", alt: "Kemeja charcoal dengan tambalan di bahu" }],
  },
  {
    id: "indigo-bottom",
    category: "apparel",
    name: "Indigo Bottom",
    price: null,
    sizes: CLOTHING,
    cover: "/produk/indigo-bottom/1.jpg",
    images: [{ src: "/produk/indigo-bottom/1.jpg", alt: "Celana indigo dengan tambalan di lutut" }],
  },
  {
    id: "totebag",
    category: "craft",
    name: "Totebag",
    price: null,
    sizes: ONE_SIZE,
    cover: "/produk/totebag/1.jpg",
    images: [{ src: "/produk/totebag/1.jpg", alt: "Totebag indigo dengan jahitan pola ombak" }],
  },
  {
    id: "pouch",
    category: "craft",
    name: "Pouch",
    price: null,
    sizes: ONE_SIZE,
    cover: "/produk/pouch/1.jpg",
    images: [{ src: "/produk/pouch/1.jpg", alt: "Pouch tambalan indigo dan kotak-kotak cokelat" }],
  },
  {
    id: "sashiko-patch",
    category: "craft",
    name: "Sashiko Patch",
    price: null,
    sizes: ONE_SIZE,
    cover: "/produk/sashiko-patch/1.jpg",
    images: [{ src: "/produk/sashiko-patch/1.jpg", alt: "Tiga patch indigo dengan jahitan geometris" }],
  },
  {
    id: "wall-art",
    category: "craft",
    name: "Wall Art",
    price: null,
    sizes: ONE_SIZE,
    cover: "/produk/wall-art/1.jpg",
    images: [{ src: "/produk/wall-art/1.jpg", alt: "Kain sashiko indigo dalam bingkai kayu" }],
  },
];

export const findProduct = (id: string) => PRODUCTS.find((p) => p.id === id);

export const inCategory = (slug: string) => PRODUCTS.filter((p) => p.category === slug);

export const productHref = (p: Product) => `/${p.category}/${p.id}/`;

export const rupiah = (n: number) => "Rp" + n.toLocaleString("id-ID");

export const priceLabel = (p: Product, quantity = 1) =>
  p.price === null ? "Harga menyusul" : rupiah(p.price * quantity);

export const sizeRange = (p: Product) =>
  p.sizes.length > 1 ? `${p.sizes[0]}-${p.sizes[p.sizes.length - 1]}` : p.sizes[0];
