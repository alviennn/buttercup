# Buttercup Baby Store — Shopify OS 2.0 Theme

Tema Shopify Online Store 2.0 untuk **Buttercup Baby Store** (Pasadena, CA), dibangun dengan sinkronisasi 1:1 antara **Figma Design System** (`vBCYIUhz0WJGSrHnJ7qMlY`), **Prototipe Lokal (`figma-reference/`)**, dan **Tema Produksi Shopify** (`buttercup-shopify-theme.zip`).

- **Visual System:** Palette Buttercup Refined (Plum `#4A2E3B`, Butter `#EAD8A6`, Cream `#F4EFE8`, Warm White `#FBF9F5`, Navbar Logo Warm Bronze-Gold `#8A5D16`), tipografi `DM Serif Display` + `DM Sans`, WCAG AA verified.
- **Sumber Kebenaran Proyek (SDD Living Vault):** `AGENTS.md`, `DESIGN.md`, dan `docs/vault/{CODEBASE,INTENT,UNITS,RELEASE}.md`.

---

## Fitur Utama Tema

- **Smart Sticky Header & 5-Column Mega Menu** (`Sale` + 8 kategori: `Car Seats`, `Strollers`, `Gear`, `Feeding`, `Bath & Potty`, `Toys`, `Clothing`, `Shoes`) + Mobile Drawer responsif.
- **AJAX Slide-Over Cart Drawer** (`/cart/add.js`, `/cart/change.js`) dengan live subtotal dan quantity stepper.
- **Side-Docked Vertical Edge Tabs** (`Get 10% Off` di tepi kiri `#EAD8A6` & `Rewards` di tepi kanan `#4A2E3B`).
- **5-Column Storefront Footer** dengan Pasadena Google Maps embed dan ikon sosial media `#EAD8A6` tanpa border.
- **Template OS 2.0 Lengkap (13 template):** Home, Catalog (semua produk tanpa filter aktif di awal), PDP, Cart, Blog, Article, About Us (`page.about-us`), Brand List (`page.brand-list`), Find Registry (`page.find-registry`), Search, 404, dan Password.

---

## Panduan Lengkap Deploy ke Shopify (Dari Install Plugin Sampai Live)

### Tahap 1 — Persiapan & Install Plugin / App di Shopify Admin

Sebelum mengunggah tema, pastikan plugin/app berikut sudah terpasang di **Shopify Admin → Apps → Add apps (Shopify App Store)**:

| No | Plugin / App | Status | Fungsi di Tema Buttercup |
| --- | --- | --- | --- |
| 1 | **Shopify Search & Discovery** *(Gratis, resmi Shopify)* | **Wajib** | Menggerakkan filter koleksi (Brand, Product Type, Price, Availability) di `snippets/facets.liquid` dan *Product Recommendations* di PDP. |
| 2 | **Gift Registry App** *(mis. Gift Reggie / MyRegistry — mount di `/apps/giftregistry`)* | **Wajib** *(jika fitur Registry aktif)* | Menangani pembuatan & pengelolaan Baby Registry. Tema menyediakan halaman pencarian khusus (`page.find-registry`), sementara alur registry penuh memakai app. |
| 3 | **Rewards / Loyalty App** *(mis. Smile.io / Rivo / Yotpo Loyalty)* | **Opsional / Rekomendasi** | Menangani poin loyalitas & widget Rewards yang terhubung dengan tab `Rewards`. |
| 4 | **Product Reviews App** *(mis. Judge.me / Loox / Yotpo)* | **Opsional / Rekomendasi** | Mengisi metafield `product.metafields.reviews.rating` & `rating_count` serta tampil lewat `@app` block pada `sections/main-product.liquid`. |

> **Setup Filter Search & Discovery:** Setelah install **Shopify Search & Discovery**, buka **Apps → Search & Discovery → Filters**, lalu aktifkan filter **Brand (Vendor)**, **Product type**, **Price**, dan **Availability**.

---

### Tahap 2 — Backup Tema Live Saat Ini (Wajib)

1. Login ke **Shopify Admin** (`https://admin.shopify.com/store/<nama-toko>`).
2. Buka **Online Store → Themes**.
3. Pada **Current theme**, klik menu **⋯ (Actions) → Duplicate**.
4. Ubah nama duplikat menjadi `Backup-Pre-Redesign-YYYY-MM-DD`. Ini adalah pengaman untuk *rollback* 1-klik jika diperlukan.

---

### Tahap 3 — Upload Tema ke Shopify (Pilih Salah Satu Metode)

#### Metode A — Upload ZIP Langsung via Shopify Admin *(Paling Cepat & Mudah)*

1. Pastikan file **`buttercup-shopify-theme.zip`** sudah tersedia di root repository ini (ukuran ~5.2 MB, berisi 7 folder standar OS 2.0: `assets`, `config`, `layout`, `locales`, `sections`, `snippets`, `templates`).
   - *(Opsional — jika Anda habis mengedit kode dan ingin membuat ulang file `.zip` di Windows PowerShell):*
     ```powershell
     $ProgressPreference = 'SilentlyContinue'
     Compress-Archive -Path assets,config,layout,locales,sections,snippets,templates -DestinationPath buttercup-shopify-theme.zip -Force
     ```
2. Di **Shopify Admin → Online Store → Themes**, gulir ke **Theme library**.
3. Klik **Add theme → Upload zip file**.
4. Pilih `buttercup-shopify-theme.zip` lalu klik **Upload file**.
5. Tunggu hingga status upload selesai. Tema akan muncul di **Theme library** sebagai **Unpublished theme** (belum menggantikan toko live).

#### Metode B — Deploy & Preview via Shopify CLI *(Untuk Developer)*

1. Install **Node.js `>= 22.12`** dan **Shopify CLI**:
   ```bash
   npm install -g @shopify/cli @shopify/theme
   ```
2. Clone repository dan masuk ke folder proyek:
   ```bash
   git clone https://github.com/alviennn/buttercup.git
   cd buttercup
   ```
3. Validasi tema terlebih dahulu:
   ```bash
   shopify theme check
   ```
4. Jalankan preview lokal terhubung ke data produk asli Shopify:
   ```bash
   shopify theme dev --store <nama-toko>.myshopify.com
   ```
5. Push tema sebagai **Unpublished theme** ke Shopify Admin:
   ```bash
   shopify theme push --unpublished --store <nama-toko>.myshopify.com
   ```

---

### Tahap 4 — Konfigurasi Menu, Halaman, Metafields & App di Theme Customizer

Di **Online Store → Themes → Theme library**, klik **Customize** pada tema Buttercup yang baru diunggah, lalu lengkapi pengaturan berikut:

1. **Navigation Menus (Online Store → Navigation):**
   - Buat/verifikasi dua Link List:
     - **Utility / explore menu** (`Home`, `Catalog`, `Blog`, `About us`, `Brand List`, `Rewards`, `Baby Registry`, `UPPAbaby Select Your Style`).
     - **Primary shopping menu** (`Sale`, `Car Seats`, `Strollers`, `Gear`, `Feeding`, `Bath & Potty`, `Toys`, `Clothing`, `Shoes` beserta sub-kategorinya).
   - Di Theme Customizer → **Header**, hubungkan kedua menu tersebut ke field **Utility / explore menu** dan **Primary shopping menu** *(atau aktifkan checkbox **Use PRD reference navigation** untuk memakai struktur mega menu bawaan)*.
2. **Assign Custom Page Templates (Online Store → Pages):**
   - Halaman **About Us** → pilih Theme template **`page.about-us`**.
   - Halaman **Brand List** → pilih Theme template **`page.brand-list`**.
   - Halaman **Find a Registry** → pilih Theme template **`page.find-registry`**.
3. **Assign Collections & Media di Home:**
   - Pada section **Hero**, **Shop by Category**, **Featured Collection (Best Sellers)**, **Campaign Banners**, dan **Brand Marquee**, hubungkan koleksi Shopify yang sesuai (`/collections/...`).
4. **Hubungkan Metafields Produk (PDP):**
   - Di Theme Customizer → buka template **Default product (`main-product`)**, hubungkan dynamic source / metafield produk ke baris collapsible: **Tech Specs**, **Functions & Features**, **Care Instructions**, dan **Compatible With**.
5. **Aktifkan App Embeds & Review Block:**
   - Di panel kiri Theme Customizer, klik ikon **App embeds** (ikon kotak/toggle) dan aktifkan embed untuk **Rewards App** & **Gift Registry App**.
   - Di template **Default product**, klik **Add block → Apps** untuk menambahkan widget **Product Reviews** (`@app`).
6. Klik **Save** di kanan atas Theme Customizer.

---

### Tahap 5 — Preview QA & Publish ke Live Store

1. Klik **⋯ → Preview** pada tema unpublished dan cek checklist berikut di **Desktop (`1440px`)** dan **Mobile (`375px`)**:
   - [ ] Navbar logo Bronze-Gold tampil tajam, Smart Sticky Navbar muncul saat scroll ke atas, dan 5-column Mega Menu terbuka mulus.
   - [ ] Mobile Drawer terbuka di atas header & edge tabs tanpa terpotong; Shop by Category bisa di-swipe horizontal.
   - [ ] Halaman Catalog menampilkan seluruh produk tanpa filter aktif di awal; filter Search & Discovery bekerja normal.
   - [ ] PDP switch varian/gambar bekerja, tombol **Add to cart** membuka **AJAX Slide-Over Cart Drawer**, ubah qty & lanjut ke **Checkout** normal.
   - [ ] Tab samping **Get 10% Off** (kiri) & **Rewards** (kanan) menempel di tepi tanpa menghalangi konten.
   - [ ] Footer 5 kolom menampilkan Pasadena Google Maps & 3 ikon sosial media `#EAD8A6` tanpa error di browser console.
2. Setelah semua QA lolos, kembali ke **Online Store → Themes → Theme library**, klik **Publish** pada tema Buttercup → konfirmasi **Publish**.
3. Lakukan *smoke test* cepat pada domain live (`https://www.buttercupbabystore.com/`) untuk alur: **Home → Catalog → PDP → Cart Drawer → Checkout**.

---

### Rollback Cepat (< 1 Menit)

Jika terjadi kendala setelah publish:
1. Buka **Shopify Admin → Online Store → Themes → Theme library**.
2. Cari `Backup-Pre-Redesign-YYYY-MM-DD`.
3. Klik **Publish** untuk mengembalikan tampilan sebelumnya secara instan tanpa kehilangan data produk maupun pesanan.

---

## Menjalankan Prototipe Lokal (`figma-reference/`)

Untuk menjalankan preview prototipe interaktif lokal (React 19 + Vite 8 + Tailwind CSS v4) tanpa perlu akses Shopify Store:

```bash
npm --prefix figma-reference install
npm --prefix figma-reference run dev
```

Build produksi prototipe:

```bash
npm --prefix figma-reference run build
```
