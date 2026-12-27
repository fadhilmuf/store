# Sashiko

Website toko Sashiko (Next.js, Tailwind CSS).

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # hasil statis di folder out/
```

- Tambah foto: taruh di `public/produk/<id>/`, lalu isi `cover` dan `images` produknya. Tanpa foto, kotaknya kosong.
- Produk, harga, ukuran, dan foto: `lib/products.ts`
- Menu samping: `components/side-nav.tsx`
