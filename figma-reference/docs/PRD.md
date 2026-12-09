# Product Requirements Document

## Buttercup Baby Store — Responsive Storefront Prototype

| Field | Value |
|---|---|
| Version | 1.0 |
| Status | Implemented prototype |
| Product | Buttercup Baby Store |
| Platform saat ini | React 19 + Vite + Tailwind CSS 4 |
| Target produksi | Shopify Online Store Theme |
| Source of truth visual | Implementasi pada `src/App.tsx` dan `src/index.css` |

## 1. Ringkasan

Buttercup Baby Store adalah storefront ecommerce produk bayi dengan fokus pada penemuan produk, navigasi kategori, merchandising, brand discovery, informasi toko lokal, dan pengalaman product detail.

Prototype mencakup:

- Home desktop dan mobile;
- utility dan primary navigation;
- dropdown navigation desktop;
- drill-down navigation mobile;
- category discovery;
- product cards;
- promotional merchandising;
- animated brand marquee;
- trust and store information;
- newsletter;
- Product Detail Page desktop dan mobile;
- responsive footer.

Prototype React memvalidasi struktur dan interaksi. Implementasi Shopify produksi harus mengganti data statis dengan data Liquid, Shopify navigation, product data, variants, inventory, metafields, cart, customer, newsletter, review app, dan product recommendations.

## 2. Tujuan

1. Membuat katalog produk bayi mudah dipahami dan dijelajahi.
2. Menempatkan kategori belanja utama langsung di navigasi.
3. Memberikan hierarki merchandising yang jelas pada Home.
4. Menampilkan product card secara konsisten.
5. Menyediakan PDP dengan alur pemilihan variant, quantity, dan Add to Bag.
6. Memberikan pengalaman mobile yang dirancang khusus, bukan versi desktop yang diperkecil.
7. Memperkuat kepercayaan melalui brand, panduan produk, dan keberadaan toko lokal.
8. Menjaga struktur agar dapat diterjemahkan ke Shopify theme tanpa custom app.

## 3. Di Luar Cakupan

- Shopify checkout redesign;
- payment atau shipping integration baru;
- product migration;
- custom search backend;
- review platform baru;
- loyalty platform baru;
- custom Shopify app;
- headless commerce migration;
- final product photography;
- perubahan struktur katalog di Shopify Admin.

## 4. Pengguna

### 4.1 Customer

Kebutuhan utama:

- menemukan produk berdasarkan kategori;
- membandingkan produk;
- mengenali brand;
- memeriksa harga dan ketersediaan;
- memilih variant dan quantity;
- menambahkan produk ke cart;
- memperoleh bantuan toko.

### 4.2 Merchant

Kebutuhan utama:

- mengelola navigation melalui Shopify link lists;
- memilih collection dan produk untuk merchandising;
- mengganti campaign image dan copy;
- mengelola product content tanpa mengubah source code;
- mempertahankan integrasi review, cart, dan inventory.

## 5. Information Architecture

### 5.1 Utility Navigation

- Home
- Catalog
- Blog
- About us
- Brand List
- Rewards
- Baby Registry
- UPPAbaby Select Your Style

### 5.2 Primary Shopping Navigation

- Car Seats
- Strollers
- Gear
- Sale
- Feeding
- Bath & Potty
- Toys
- Clothing
- Shoes

### 5.3 Confirmed Dropdown Content

#### Car Seats

- Shop All Car Seats
- Infant Car Seats
- Convertible Car Seats
- Booster Seats
- Car Seat Accessories

#### Strollers

- Shop All Strollers
- Full-Size Strollers
- Double Strollers
- Jogging Strollers
- Travel / Compact Strollers
- Stroller Wagon
- Stroller Accessories

#### Gear

- Shop All Gear
- Baby Carriers & Slings
- Swings & Bouncers
- Diaper Bags
- High Chairs

#### Feeding

- Shop All Feeding
- Bottle Feeding
- High Chairs

#### Toys

- Teethers & Accessories

#### Shoes

- Girl Shoes

Sale, Bath & Potty, dan Clothing berfungsi sebagai direct destination pada prototype.

## 6. Global Experience

### 6.1 Announcement Bar

- menampilkan pesan complimentary shipping;
- menyediakan link toko Vancouver pada desktop;
- pada mobile hanya pesan utama yang tampil.

### 6.2 Header Desktop

- utility navigation;
- logo Buttercup Baby;
- search field;
- account icon;
- bag icon dengan item count;
- primary shopping navigation;
- dropdown muncul melalui hover atau keyboard focus.

### 6.3 Header Mobile

- hamburger trigger di kiri;
- logo di tengah;
- cart di kanan;
- search tidak ditampilkan pada mobile;
- touch target harus mudah dipilih.

### 6.4 Mobile Navigation Drawer

Drawer dibagi menjadi:

1. Shop;
2. Explore;
3. Account.

Kategori dengan child links membuka drill-down view. Drill-down menyediakan Back to Shop. Drawer dapat di-scroll dan ditutup melalui close button atau scrim.

### 6.5 Footer

Footer menampilkan:

- logo;
- brand statement;
- social links;
- Shop links;
- Help links;
- alamat dan jam toko;
- Privacy, Terms, currency, dan copyright.

## 7. Home Page

### 7.1 Hero

Konten:

- eyebrow;
- heading;
- body copy;
- primary CTA;
- secondary CTA;
- lifestyle image.

Desktop menggunakan two-column composition. Mobile menggunakan image dan content stack dengan image memenuhi lebar area hero.

### 7.2 Shop by Category

Kategori:

- Strollers;
- Car Seats;
- Nursery;
- Feeding;
- Baby Gear;
- Toys & Play.

Behavior:

- judul berada di dalam gambar;
- judul terpusat pada default state;
- panah tersembunyi pada default state;
- saat hover, focus, atau active, judul bergeser ke kiri dan panah muncul;
- image memiliki subtle zoom pada hover;
- desktop menampilkan enam kolom;
- tablet tiga kolom;
- mobile dua kolom.

### 7.3 Best Sellers

Menampilkan empat reusable product cards.

Product card berisi:

- image;
- brand;
- product title;
- price;
- compare-at price jika tersedia;
- optional badge;
- favorite control.

Badge yang didukung:

- Best seller;
- New;
- Sale.

### 7.4 Promotional Merchandising

Dua promotion cards:

- Strollers and travel;
- Furniture and sleep.

Setiap card memiliki image, eyebrow, heading, dan link.

### 7.5 Brand Marquee

Brand marquee bergerak horizontal secara kontinu dan berhenti saat hover atau keyboard focus.

Brand:

1. UPPAbaby
2. Nuna
3. Veer
4. Doona
5. Maxi-Cosi
6. BABYZEN
7. Stokke
8. BOB Gear
9. Bugaboo
10. Cybex

Jika user memilih reduced motion, animasi berhenti dan daftar dapat di-scroll manual.

### 7.6 Shopping at Buttercup

Empat value propositions:

- Curated selection;
- Established brands;
- Product guidance;
- Vancouver store.

### 7.7 Store Feature

Menampilkan image, lokasi, heading, body copy, Visit Our Store CTA, dan Our Story link.

### 7.8 Newsletter

Form terdiri dari:

- email label;
- email input;
- Join Our List action;
- consent note;
- confirmation state.

Pada produksi, submission harus menggunakan Shopify newsletter/customer behavior.

## 8. Product Detail Page

PDP dibuka dari product card melalui hash route `#product`.

### 8.1 Breadcrumb

Home / Car Seats / Product

### 8.2 Product Media

- dominant main image;
- three thumbnail controls;
- active thumbnail state;
- desktop thumbnail rail;
- mobile horizontal thumbnail row.

### 8.3 Purchase Panel

Menampilkan:

- brand;
- product title;
- selected style;
- price;
- availability;
- color options;
- quantity selector;
- Add to Bag;
- shipping dan store-support notes.

Prototype menggunakan:

**Cybex Aton G Swivel SensorSafe Infant Car Seat — Moon Black**

### 8.4 Quantity

- decrement tidak boleh menghasilkan quantity kurang dari satu;
- increment menambah quantity satu per interaksi;
- output quantity harus memiliki accessible label.

### 8.5 Add to Bag

- menjadi primary CTA;
- mengubah label menjadi Added to Bag;
- menambah cart count di header.

Pada produksi, action harus menggunakan valid Shopify product form dan selected variant ID.

### 8.6 Product Information

Accordion sections:

- Product details;
- Tech specs;
- Functions;
- Care instructions;
- Compatible with.

Product Details terbuka secara default.

### 8.7 Reviews

Prototype menyediakan reserved area. Produksi harus mempertahankan markup dan behavior review provider yang sudah digunakan merchant.

### 8.8 Recommendations

- heading You May Also Like;
- empat reusable product cards;
- Back to Car Seats link.

Produksi harus menggunakan Shopify recommendations atau existing theme logic.

## 9. Responsive Requirements

### Desktop

- target reference: 1440px;
- 4-column product grid;
- 6-column category grid;
- visible utility navigation;
- horizontal primary navigation;
- dropdown menus;
- two-column Hero dan PDP.

### Tablet

- target reference: 768px;
- category grid tiga kolom;
- product grid dua kolom;
- content spacing dikurangi.

### Mobile

- target reference: 390px;
- tidak boleh terjadi horizontal page overflow;
- compact header;
- mobile navigation drawer;
- category dan product grid dua kolom;
- stacked promotional cards;
- stacked store feature dan newsletter;
- PDP media tampil sebelum purchase information;
- purchase controls memiliki touch target yang memadai.

## 10. Visual System

### Typography

- Display/headings: DM Serif Display;
- UI/body: DM Sans;
- typography source: Google Fonts.

### Current Color Tokens

| Token | Value | Usage |
|---|---|---|
| Primary plum | `#462539` | navigation, CTA, high-emphasis surfaces |
| Dark plum | `#301726` | headings, footer |
| Butter | `#F3D76F` | accent, newsletter, focus |
| Butter light | `#FBF2CE` | hero supporting surface |
| Cream | `#FAF8F3` | section background |
| Warm white | `#FFFDF9` | storefront canvas |
| Sage | `#D8DFD2` | New badge |
| Ink | `#261F23` | main text |
| Muted | `#71686D` | secondary text |
| Border | `#DED9D4` | dividers and controls |
| Sale | `#B84A3C` | sale emphasis |

### Layout Tokens

- maximum page width: 1320px;
- desktop side padding: 32px;
- tablet side padding: 22px;
- mobile side padding: 18px;
- primary breakpoint: 740px;
- tablet breakpoint: 1000px.

## 11. Interaction States

- visible keyboard focus on buttons, links, dan inputs;
- favorite button menggunakan `aria-pressed`;
- PDP thumbnails menggunakan `aria-pressed`;
- variant options menggunakan `aria-pressed`;
- dropdown dapat dibuka dengan `focus-within`;
- marquee berhenti saat focus;
- reduced motion menonaktifkan marquee animation;
- mobile drawer memiliki scrim dan close control.

## 12. Data Mapping untuk Shopify

| UI | Shopify source |
|---|---|
| Navigation | `linklists` / Shopify Navigation |
| Category cards | section blocks + collection URL |
| Product cards | collection products |
| Product title | `product.title` |
| Vendor | `product.vendor` |
| Price | selected variant price |
| Compare-at price | selected variant compare-at price |
| Availability | selected variant availability |
| Media | `product.media` |
| Options | `product.options_with_values` |
| Quantity | product form quantity input |
| Add to cart | Shopify product form |
| Product description | `product.description` |
| Specs | existing content atau confirmed metafields |
| Reviews | existing review app |
| Recommendations | Shopify product recommendations |
| Newsletter | Shopify customer/newsletter form |

## 13. Asset Inventory

### Buttercup Logo

`public/new-folder/logo500x500_170x@2x.svg`

### Brand Logo Sprite

- `public/assets/brand-logos.png`
- `public/assets/brand-logos-transparent.png`

### Individual Brand Logos

Individual transparent PNG files tersedia pada `public/assets/brands/`.

| Brand | File |
|---|---|
| UPPAbaby | `uppababy.png` |
| Nuna | `nuna.png` |
| Veer | `veer.png` |
| Doona | `doona.png` |
| Maxi-Cosi | `maxi-cosi.png` |
| BABYZEN | `babyzen.png` |
| Stokke | `stokke.png` |
| BOB Gear | `bob-gear.png` |
| Bugaboo | `bugaboo.png` |
| Cybex | `cybex.png` |

Metadata machine-readable tersedia pada `public/assets/brands/manifest.json`.

### Photography

Prototype menggunakan remote Unsplash images. Produksi harus menggunakan Shopify responsive images dan merchant-approved photography.

## 14. Accessibility Requirements

- semua interactive controls harus dapat digunakan dengan keyboard;
- focus state harus terlihat;
- icon-only controls memerlukan accessible label;
- image informatif memerlukan alt text;
- status tidak boleh disampaikan hanya melalui warna;
- drawer hierarchy harus dapat dipahami screen reader;
- touch target utama minimum sekitar 44px;
- contrast harus divalidasi sebelum produksi;
- reduced-motion preference harus dihormati.

## 15. Performance Requirements

- hindari JavaScript tambahan yang tidak diperlukan;
- gunakan responsive Shopify image rendering pada produksi;
- lazy-load image di bawah fold jika didukung theme;
- pertahankan logo dalam aset lokal;
- jangan memuat sprite dan individual logo secara bersamaan pada implementasi produksi;
- gunakan Shopify native section rendering dan product recommendation endpoint.

## 16. Acceptance Criteria

### Global

- navigation desktop dan mobile menampilkan seluruh confirmed destinations;
- search tetap tersedia pada desktop;
- account dan cart dapat ditemukan;
- tidak ada horizontal page overflow pada mobile;
- footer berfungsi pada seluruh breakpoint.

### Home

- hero menjadi pesan utama pertama;
- enam kategori dapat dipilih;
- category title tampil di dalam image;
- empat product cards tampil konsisten;
- promotional cards tetap terbaca;
- brand marquee menampilkan sepuluh logo;
- newsletter memiliki confirmation state.

### PDP

- thumbnail mengubah main media;
- variant option dapat dipilih;
- quantity tidak dapat turun di bawah satu;
- Add to Bag memperbarui cart count;
- product information dapat dibuka dan ditutup;
- recommendations menggunakan reusable Product Card;
- Back to Car Seats tersedia.

### Responsive

- desktop, tablet, dan mobile memiliki hierarchy yang jelas;
- mobile navigation menggunakan drill-down;
- mobile PDP menempatkan media sebelum purchase controls;
- semua primary actions mudah ditekan.

## 17. Prototype Limitations

- data produk masih hardcoded;
- routes menggunakan URL hash;
- search belum melakukan query;
- account dan checkout belum terhubung;
- cart hanya menyimpan count selama session React;
- newsletter belum dikirim ke backend;
- product images masih menggunakan editorial photography;
- reviews masih placeholder;
- dropdown taxonomy harus divalidasi dengan Shopify Admin;
- final Shopify theme architecture belum tersedia di repository ini.

## 18. Open Questions

1. Shopify theme apa yang akan menjadi basis produksi?
2. App review apa yang sedang digunakan?
3. Apakah existing search menggunakan Shopify predictive search?
4. Collection apa yang menjadi source Best Sellers?
5. Apakah brand list dikelola melalui metaobjects, navigation, atau vendor taxonomy?
6. Metafields apa yang tersedia untuk specs, care, dan compatibility?
7. Apakah quick add dibutuhkan?
8. Apakah logo individual perlu dikonversi ke SVG resmi sebelum produksi?
9. Apakah imagery final disediakan merchant?
10. Apakah UPPAbaby Select Your Style memiliki integration atau route khusus?

---

# Appendix A — Detailed Navigation Specification

Bagian ini mendokumentasikan seluruh isi navigasi yang terlihat pada prototype. Tidak ada menu atau child link lain yang boleh diasumsikan sebagai confirmed requirement.

## A.1 Urutan Struktur Header Desktop

Urutan dari atas ke bawah:

1. Announcement Bar;
2. Utility Navigation;
3. Main Header;
4. Primary Shopping Navigation;
5. Dropdown Navigation ketika menu memiliki child links.

## A.2 Announcement Bar

| Area | Content | Behavior |
|---|---|---|
| Center | `Complimentary shipping on orders over $75` | Informational text |
| Right desktop | `Visit our Vancouver store` | Link ke `#store` dengan arrow icon |
| Mobile | Hanya complimentary shipping message | Store link disembunyikan |

## A.3 Utility Navigation Inventory

| Order | Label | Prototype destination | Emphasis |
|---:|---|---|---|
| 1 | Home | `#home` | Standard |
| 2 | Catalog | `#catalog` | Standard |
| 3 | Blog | `#blog` | Standard |
| 4 | About us | `#about-us` | Standard |
| 5 | Brand List | `#brand-list` | Standard |
| 6 | Rewards | `#rewards` | Standard |
| 7 | Baby Registry | `#baby-registry` | Standard |
| 8 | UPPAbaby Select Your Style | `#uppababy-select-your-style` | Featured utility link |

### Utility Navigation Rules

- desktop only pada current prototype;
- urutan tidak boleh berubah tanpa business approval;
- UPPAbaby destination harus tetap paling mudah dibedakan;
- utility links tidak boleh lebih dominan daripada shopping navigation;
- produksi harus menggunakan Shopify Navigation sebagai source of truth.

## A.4 Main Header Inventory

| Position | Element | Desktop | Mobile |
|---|---|---:|---:|
| Left | Buttercup logo | Yes | Centered instead |
| Center | Search field | Yes | No |
| Right | Account icon | Yes | Drawer only |
| Right | Bag/cart icon | Yes | Yes |
| Bag badge | Initial count `2` | Yes | Yes |
| Left | Hamburger | No | Yes |

### Search Field

- placeholder: `Search strollers, car seats, brands...`;
- icon: magnifying glass;
- submit label: `Search`;
- prototype mencegah default form submission;
- produksi harus dihubungkan ke Shopify search atau predictive search;
- search tidak ditampilkan pada mobile prototype.

## A.5 Primary Shopping Navigation Matrix

| Order | Menu | Type | Has dropdown | Prototype destination |
|---:|---|---|---:|---|
| 1 | Car Seats | Category | Yes | `#car-seats` |
| 2 | Strollers | Category | Yes | `#strollers` |
| 3 | Gear | Category | Yes | `#gear` |
| 4 | Sale | Promotional category | No | `#sale` |
| 5 | Feeding | Category | Yes | `#feeding` |
| 6 | Bath & Potty | Category | No | `#bath-&-potty` |
| 7 | Toys | Category | Yes | `#toys` |
| 8 | Clothing | Category | No | `#clothing` |
| 9 | Shoes | Category | Yes | `#shoes` |

Sale menggunakan sale accent dan tidak memiliki child menu pada prototype.

## A.6 Exact Dropdown Content

### A.6.1 Car Seats

Dropdown heading: `Car Seats`

| Order | Link | Role |
|---:|---|---|
| 1 | Shop All Car Seats | Primary dropdown CTA |
| 2 | Infant Car Seats | Collection |
| 3 | Convertible Car Seats | Collection |
| 4 | Booster Seats | Collection |
| 5 | Car Seat Accessories | Collection |

### A.6.2 Strollers

Dropdown heading: `Strollers`

| Order | Link | Role |
|---:|---|---|
| 1 | Shop All Strollers | Primary dropdown CTA |
| 2 | Full-Size Strollers | Collection |
| 3 | Double Strollers | Collection |
| 4 | Jogging Strollers | Collection |
| 5 | Travel / Compact Strollers | Collection |
| 6 | Stroller Wagon | Collection |
| 7 | Stroller Accessories | Collection |

### A.6.3 Gear

Dropdown heading: `Gear`

| Order | Link | Role |
|---:|---|---|
| 1 | Shop All Gear | Primary dropdown CTA |
| 2 | Baby Carriers & Slings | Collection |
| 3 | Swings & Bouncers | Collection |
| 4 | Diaper Bags | Collection |
| 5 | High Chairs | Collection |

### A.6.4 Feeding

Dropdown heading: `Feeding`

| Order | Link | Role |
|---:|---|---|
| 1 | Shop All Feeding | Primary dropdown CTA |
| 2 | Bottle Feeding | Collection |
| 3 | High Chairs | Collection |

### A.6.5 Toys

Dropdown heading: `Toys`

| Order | Link | Role |
|---:|---|---|
| 1 | Teethers & Accessories | Collection |

`Shop All Toys` belum ada pada prototype dan tidak boleh dianggap confirmed tanpa Shopify Navigation verification.

### A.6.6 Shoes

Dropdown heading: `Shoes`

| Order | Link | Role |
|---:|---|---|
| 1 | Girl Shoes | Collection |

Child links lain belum dikonfirmasi.

## A.7 Dropdown Interaction

- dropdown dibuka ketika parent di-hover;
- dropdown juga dibuka melalui `focus-within` untuk keyboard;
- chevron berputar 180 derajat saat dropdown terbuka;
- dropdown muncul tepat di bawah primary navigation;
- link pertama yang dimulai dengan `Shop All` menggunakan stronger CTA treatment;
- link menggunakan URL hash pada prototype;
- dropdown tidak berisi product card atau featured product pada current version;
- jika product merchandising akan ditambahkan ke dropdown, hal tersebut memerlukan requirement dan data source baru.

## A.8 Mobile Navigation — Root Level

### Header

| Left | Center | Right |
|---|---|---|
| Hamburger | Buttercup logo | Cart icon + count |

### Drawer — SHOP

| Label | Interaction |
|---|---|
| Car Seats | Membuka drill-down |
| Strollers | Membuka drill-down |
| Gear | Membuka drill-down |
| Sale | Direct link |
| Feeding | Membuka drill-down |
| Bath & Potty | Direct link |
| Toys | Membuka drill-down |
| Clothing | Direct link |
| Shoes | Membuka drill-down |

### Drawer — EXPLORE

- Home
- Catalog
- Blog
- About us
- Brand List
- Rewards
- Baby Registry
- UPPAbaby Select Your Style

### Drawer — ACCOUNT

- Customer account
- Cart dengan current cart count

### Mobile Drill-Down

- heading sesuai parent category;
- menampilkan hanya child links dari category aktif;
- menyediakan `← Back to shop`;
- full nested hierarchy tidak terbuka secara bersamaan;
- close button menutup drawer dan mereset active submenu;
- memilih direct link menutup drawer.

---

# Appendix B — Exact Home Page Content Inventory

## B.1 Urutan Section

1. Hero
2. Shop by Category
3. Best Sellers
4. Promotional Cards
5. Brands
6. Shopping at Buttercup
7. Store Feature
8. Newsletter
9. Footer

Urutan ini adalah current implemented order.

## B.2 Hero Content

| Element | Exact content |
|---|---|
| Eyebrow | `Buttercup Baby Co.` |
| Heading | `Baby gear for everyday life.` |
| Body | `Strollers, car seats, nursery furniture, and daily essentials from established brands.` |
| Primary CTA | `Shop best sellers` |
| Primary destination | `#products` |
| Secondary CTA | `Explore categories` |
| Secondary destination | `#categories` |
| Image alt | `Mother spending a quiet moment with her baby` |

### Hero Layout

Desktop:

- split layout;
- copy di kiri;
- image di kanan;
- image menggunakan cover crop.

Mobile:

- image dan copy menjadi stacked;
- image muncul sebelum copy secara visual;
- CTA menjadi full-width stacked buttons;
- image memenuhi available hero width;
- heading dan body menggunakan reduced type scale.

## B.3 Shop by Category Inventory

Section heading: `Shop by category`

| Order | Category | Image source key | Prototype destination |
|---:|---|---|---|
| 1 | Strollers | `photos.stroller` | `#strollers` |
| 2 | Car Seats | `photos.hero` | `#car-seats` |
| 3 | Nursery | `photos.nursery` | `#nursery` |
| 4 | Feeding | `photos.essentials` | `#feeding` |
| 5 | Baby Gear | `photos.apparel` | `#baby-gear` |
| 6 | Toys & Play | `photos.toys` | `#toys-&-play` |

### Category Card Anatomy

1. full card link;
2. image container;
3. category title overlay;
4. arrow icon container.

### Category Card States

Default:

- title berada di tengah bawah image;
- title tidak memiliki white background;
- title berwarna putih dengan text shadow;
- arrow tersembunyi.

Hover/focus/active:

- image mengalami subtle zoom;
- title bergeser ke kiri;
- arrow muncul di kanan;
- card tetap tidak memiliki border.

Responsive:

- desktop: 6 columns;
- tablet: 3 columns;
- mobile: 2 columns.

## B.4 Best Sellers Product Inventory

Section heading: `Best sellers`

Section action: `View all`

| Order | Brand | Product | Current price | Compare-at | Badge |
|---:|---|---|---:|---:|---|
| 1 | UPPAbaby | Vista V3 Stroller | `$999.99` | — | Best seller |
| 2 | Nuna | PIPA Aire RX Infant Car Seat | `$550.00` | — | New |
| 3 | Oeuf | Classic Convertible Crib | `$895.00` | `$995.00` | Sale |
| 4 | PlanToys | Wooden Ride-On Toy | `$129.00` | — | None |

### Product Card Anatomy

1. image;
2. optional merchandising badge;
3. favorite icon button;
4. brand;
5. linked product title;
6. current price;
7. compare-at price jika tersedia.

### Product Card Behavior

- favorite default state: not saved;
- favorite click toggles local state;
- saved state menggunakan filled heart;
- button memiliki dynamic `aria-label`;
- button menggunakan `aria-pressed`;
- image melakukan subtle zoom saat card di-hover;
- product title membuka `#product`;
- current prototype mengarahkan seluruh product title ke PDP example yang sama;
- produksi wajib menggunakan masing-masing `product.url`.

## B.5 Promotional Cards

### Promotion 1

| Element | Content |
|---|---|
| Eyebrow | `Strollers and travel` |
| Heading | `Gear for getting around` |
| CTA | `Shop travel gear` |
| Destination | `#strollers` |
| Alt text | `Baby ready for an outing in a stroller` |

### Promotion 2

| Element | Content |
|---|---|
| Eyebrow | `Furniture and sleep` |
| Heading | `Build the nursery` |
| CTA | `Shop nursery` |
| Destination | `#nursery` |
| Alt text | `Calm and modern nursery` |

Desktop menggunakan dua kolom. Mobile menggunakan vertical stack.

## B.6 Brand Section

Section heading: `Brands`

Section action: `View all brands`

| Order | Brand | Prototype destination | Individual asset |
|---:|---|---|---|
| 1 | UPPAbaby | `#uppababy` | `/assets/brands/uppababy.png` |
| 2 | Nuna | `#nuna` | `/assets/brands/nuna.png` |
| 3 | Veer | `#veer` | `/assets/brands/veer.png` |
| 4 | Doona | `#doona` | `/assets/brands/doona.png` |
| 5 | Maxi-Cosi | `#maxi-cosi` | `/assets/brands/maxi-cosi.png` |
| 6 | BABYZEN | `#babyzen` | `/assets/brands/babyzen.png` |
| 7 | Stokke | `#stokke` | `/assets/brands/stokke.png` |
| 8 | BOB Gear | `#bob-gear` | `/assets/brands/bob-gear.png` |
| 9 | Bugaboo | `#bugaboo` | `/assets/brands/bugaboo.png` |
| 10 | Cybex | `#cybex` | `/assets/brands/cybex.png` |

### Marquee Behavior

- dua identical brand groups membentuk seamless loop;
- group kedua diberi `aria-hidden`;
- duplicated links tidak dapat menerima tab focus;
- duration saat ini: 34 seconds;
- direction: horizontal;
- hover dan focus menghentikan animasi;
- reduced motion menghapus animasi dan mengaktifkan manual overflow scrolling.

## B.7 Shopping at Buttercup Content

Section heading: `Shopping at Buttercup`

| Order | Heading | Body |
|---:|---|---|
| 1 | Curated selection | `A focused range of baby gear, furniture, clothing, and toys.` |
| 2 | Established brands | `Products from brands including UPPAbaby, Nuna, Stokke, and Oeuf.` |
| 3 | Product guidance | `Speak with our team before deciding on a stroller, car seat, or nursery setup.` |
| 4 | Vancouver store | `See products in person and get help from our local team.` |

Desktop menggunakan 4 columns. Tablet dan mobile menggunakan 2 columns.

## B.8 Store Feature Exact Content

| Element | Content |
|---|---|
| Eyebrow | `Vancouver, BC` |
| Heading | `See it in person.` |
| Body | `Visit our West 4th Avenue store for product demos and practical advice from our team.` |
| Primary CTA | `Visit our store` |
| Primary destination | `#visit` |
| Secondary CTA | `Our story` |
| Secondary destination | `#story` |
| Image alt | `Parent and child enjoying a warm moment together` |

Desktop menggunakan image/content split. Mobile menggunakan vertical stack.

## B.9 Newsletter Exact Content

| Element | Content |
|---|---|
| Eyebrow | `Email updates` |
| Heading | `New products and store news.` |
| Supporting copy | `Occasional updates about new arrivals, events, and promotions.` |
| Input label | `Email address` |
| Placeholder | `you@example.com` |
| Submit | `Join our list` |
| Consent | `By subscribing, you agree to receive marketing emails. Unsubscribe anytime.` |
| Success state | `Subscription confirmed.` |

Behavior:

- email menggunakan native required validation;
- submit hanya mengubah local React state;
- form diganti success message setelah valid submit;
- produksi harus menggunakan Shopify form dan error states.

## B.10 Footer Exact Inventory

### Brand Area

- Buttercup logo;
- `Thoughtful essentials for your family’s next chapter.`;
- Instagram;
- Pinterest.

### Shop Column

- Strollers
- Car Seats
- Nursery
- Baby Gear
- Clothing
- Sale

### Help Column

- Contact us
- Shipping & delivery
- Returns
- Gift registry
- FAQs

### Visit Us Column

- 2005 W 4th Avenue
- Vancouver, BC
- Mon–Sat 10–6
- Sun 11–5

### Footer Bottom

- `© 2026 Buttercup Baby Co.`
- Privacy
- Terms
- CAD $

---

# Appendix C — Complete Product Detail Page Specification

## C.1 PDP Section Order

1. Global header;
2. Breadcrumb;
3. Main product media and purchase panel;
4. Product information accordions;
5. Reviews placeholder;
6. You May Also Like;
7. Back to Car Seats;
8. Global footer.

## C.2 PDP Reference Product

| Field | Prototype value |
|---|---|
| Vendor | Cybex |
| Product title | Cybex Aton G Swivel SensorSafe Infant Car Seat |
| Displayed style | Moon Black |
| Price | `$449.95` |
| Availability | `In stock and ready to ship` |
| Initial quantity | `1` |
| Initial cart count | `2` |

## C.3 Breadcrumb

Exact hierarchy:

1. Home;
2. Car Seats;
3. Cybex Aton G Swivel.

Breadcrumb is shown above the main PDP grid.

## C.4 Product Media Gallery

### Desktop Form

- narrow thumbnail column at left;
- main image to the right;
- main media is visually dominant;
- three thumbnails;
- selected thumbnail receives active border.

### Mobile Form

- main image full-width before purchase panel;
- horizontal thumbnail row below main image;
- thumbnail row can scroll if media count grows;
- media remains before brand, title, price, variants, dan cart CTA.

### Current Media Sources

1. `photos.hero`;
2. `photos.essentials`;
3. `photos.nursery`.

Current photography is placeholder imagery. Shopify production must render `product.media`, preserve media type, and support non-image media already supported by the theme.

### Gallery Interaction

- clicking thumbnail updates `activeMedia`;
- main image source changes immediately;
- active thumbnail uses `aria-pressed="true"`;
- thumbnail buttons include `View product image {index}` labels.

## C.5 Purchase Panel Anatomy

Order:

1. Vendor;
2. Product title;
3. Selected style;
4. Price;
5. Availability;
6. Variant fieldset;
7. Quantity;
8. Add to Bag;
9. Shipping note;
10. Store-support note.

Desktop purchase panel uses sticky positioning. Mobile purchase panel uses normal document flow.

## C.6 Variant Selector

Field label:

`Color: {selectedColor}`

| Option | Visual swatch | Initial state |
|---|---|---|
| Moon Black | Dark swatch | Selected |
| Lava Grey | Grey swatch | Not selected |

Behavior:

- click mengubah selected color;
- selected option menerima selected border;
- setiap option menggunakan `aria-pressed`;
- prototype tidak mengubah price, inventory, atau media berdasarkan variant;
- produksi harus resolve selected options ke valid Shopify variant.

## C.7 Quantity Control

Visual structure:

`[-] [quantity] [+]`

Behavior:

- decrement menggunakan `Math.max(1, quantity - 1)`;
- minimum quantity adalah satu;
- increment menambah satu;
- output memiliki `aria-label="Quantity"`;
- minus dan plus memiliki accessible labels;
- produksi harus menghormati Shopify quantity rules.

## C.8 Add to Bag

Default label:

`Add to bag`

After click:

`Added to bag`

Behavior:

- menambah header cart count satu per click;
- mengubah local `added` state menjadi true;
- current prototype tidak membuat line item;
- produksi harus mengirim selected variant ID dan quantity melalui Shopify product form;
- sold-out state harus men-disable action;
- error feedback harus ditambahkan pada integrasi produksi.

## C.9 Purchase Notes

- `Free shipping on orders over $75`
- `Available for in-store support in Vancouver`

Merchant harus mengonfirmasi kedua pesan sebelum produksi.

## C.10 Product Information Accordion

### Product Details

Open by default.

Current prototype content:

`The Aton G Swivel combines a 180-degree swivel base with a lightweight infant carrier. Existing Shopify product content should populate this area in production.`

### Tech Specs

Current prototype content:

`Age range, child height, child weight, and product group will be mapped from existing product content or confirmed Shopify metafields.`

Production structure should support:

- Age Range;
- Child Height;
- Child Weight;
- Product Group.

### Functions

Current prototype content:

`Supports the product’s existing feature list, including installation, carrying, canopy, and safety information.`

Long feature lists must remain readable and must not invent safety claims.

### Care Instructions

Current prototype content:

`Care content will be presented from the current product record without truncation.`

Production content source:

- existing product description; or
- confirmed metafield.

### Compatible With

Current prototype content:

`Compatible bases, accessories, covers, and stroller systems will appear here when supplied by current Shopify data.`

Production may support:

- bases;
- adapters;
- rain covers;
- insect nets;
- sun shades;
- compatible stroller systems;
- linked products only jika current data structure mendukung product references.

### Accordion Behavior

- Product Details open secara default;
- heading menggunakan native `summary`;
- chevron berputar ketika section open;
- content dapat dibuka dan ditutup tanpa custom dependency;
- pada mobile ukuran heading dikurangi;
- existing product content tidak boleh dipotong hanya untuk menyesuaikan layout.

## C.11 Reviews

Exact section labels:

- eyebrow: `Customer reviews`;
- heading: `Reviews`;
- placeholder: `The existing Shopify review integration will render in this reserved area.`

Production requirements:

- identifikasi review app;
- pertahankan app-generated markup;
- pertahankan rating summary;
- pertahankan review count;
- pertahankan review list;
- pertahankan write-a-review action jika tersedia;
- jangan membuat review atau rating statis.

## C.12 You May Also Like

Heading:

`You may also like`

Current prototype menggunakan empat product cards yang sama dengan Best Sellers:

1. UPPAbaby Vista V3 Stroller;
2. Nuna PIPA Aire RX Infant Car Seat;
3. Oeuf Classic Convertible Crib;
4. PlanToys Wooden Ride-On Toy.

Production:

- menggunakan Shopify product recommendations; atau
- existing recommendation logic; atau
- merchant-selected collection;
- product card harus sama dengan global Product Card;
- desktop menampilkan empat columns;
- mobile menampilkan dua columns.

## C.13 Back to Collection

Label:

`Back to Car Seats`

Prototype destination:

`#car-seats`

Produksi harus menggunakan collection-aware URL bila PDP dibuka dari collection context.

## C.14 PDP Desktop Layout

```text
Breadcrumb

┌──────────────────────────────┬──────────────────────────────┐
│ Thumbnails + Main Media      │ Vendor                       │
│                              │ Product Title                │
│                              │ Style                        │
│                              │ Price                        │
│                              │ Availability                 │
│                              │ Variant Options              │
│                              │ Quantity + Add to Bag        │
│                              │ Purchase Notes               │
└──────────────────────────────┴──────────────────────────────┘

Product Details
Tech Specs
Functions
Care Instructions
Compatible With

Reviews

You May Also Like
Back to Car Seats
```

## C.15 PDP Mobile Layout

```text
Breadcrumb
Main Product Media
Horizontal Thumbnails
Vendor
Product Title
Style
Price
Availability
Variant Options
Quantity
Add to Bag
Purchase Notes
Product Details
Tech Specs
Functions
Care Instructions
Compatible With
Reviews
You May Also Like
Back to Car Seats
```

---

# Appendix D — Component, State, and Routing Matrix

## D.1 Reusable Components

| Component | Used in | Required states |
|---|---|---|
| Logo | Header, drawer, footer | Default |
| Icon | Global UI | Arrow, bag, chevron, close, heart, menu, search, user |
| SectionHeader | Home and PDP recommendation | Default, optional eyebrow, optional action |
| ProductCard | Best Sellers, recommendations | Default, badge, compare-at, saved |
| Button | Hero, store, newsletter, PDP | Primary, secondary, branded/light |
| CategoryCard | Category discovery | Default, hover, focus, active |
| BrandItem | Brand marquee | Default, hover, focus |
| Accordion | PDP information | Open, closed |
| Quantity | PDP | Minimum, incremented |
| VariantOption | PDP | Selected, unselected |
| MobileDrawer | Global mobile | Closed, root open, submenu open |

## D.2 React State Inventory

| State | Initial value | Purpose |
|---|---|---|
| `menuOpen` | `false` | Mobile drawer visibility |
| `mobileSubmenu` | `null` | Active mobile drill-down |
| `cartCount` | `2` | Header bag count |
| `email` | empty string | Newsletter input |
| `subscribed` | `false` | Newsletter success state |
| `page` | hash-dependent | Home or PDP |
| `saved` | `false` per card | Favorite state |
| `activeMedia` | `0` | PDP selected media |
| `selectedColor` | `Moon Black` | PDP selected option |
| `quantity` | `1` | PDP quantity |
| `added` | `false` | PDP Add to Bag confirmation |

## D.3 Prototype Routing

| Hash | Result |
|---|---|
| `#product` | Render Product Detail Page |
| Any other hash | Render Home |

Hash change behavior:

- page state diperbarui;
- mobile drawer ditutup;
- mobile submenu direset;
- window scroll ke top dengan smooth behavior.

Production harus mengganti hash routing dengan Shopify canonical routes.

## D.4 Interaction Acceptance Matrix

| Interaction | Expected result |
|---|---|
| Hover desktop nav parent | Dropdown appears |
| Keyboard focus inside nav parent | Dropdown remains visible |
| Open mobile menu | Drawer enters from left |
| Click drawer scrim | Drawer closes |
| Select category with children | Drill-down appears |
| Back to Shop | Root mobile menu returns |
| Click category card | Navigate to category hash |
| Hover category card | Title shifts left, arrow appears |
| Toggle favorite | Heart state and `aria-pressed` update |
| Click product title | PDP opens |
| Click PDP thumbnail | Main media changes |
| Select PDP color | Selected color label and state update |
| Quantity minus at one | Quantity remains one |
| Quantity plus | Quantity increments |
| Add to Bag | Button confirms and cart count increments |
| Open accordion | Content appears and chevron rotates |
| Submit valid email | Form becomes confirmation message |
| Hover brand marquee | Animation pauses |
| Reduced motion active | Brand animation disabled |

## D.5 Production Readiness Checklist

- [ ] Replace all hash links with Shopify routes.
- [ ] Replace hardcoded navigation with Shopify Navigation.
- [ ] Replace hardcoded product arrays with Shopify products/collections.
- [ ] Replace Unsplash images with Shopify image sources.
- [ ] Wire predictive search.
- [ ] Wire customer account route.
- [ ] Wire Shopify cart and cart drawer.
- [ ] Implement Shopify product form.
- [ ] Synchronize variants, price, inventory, and media.
- [ ] Confirm quantity rules.
- [ ] Identify review app.
- [ ] Wire Shopify product recommendations.
- [ ] Wire Shopify newsletter form.
- [ ] Convert marketing copy to section settings.
- [ ] Convert merchandising cards to section blocks.
- [ ] Validate canonical URLs and SEO semantics.
- [ ] Test desktop, tablet, and mobile.
- [ ] Test keyboard navigation and screen reader labels.
- [ ] Test reduced motion.
- [ ] Test performance with production imagery.
- [ ] Confirm all brand asset usage rights.
