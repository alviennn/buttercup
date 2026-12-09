import { FormEvent, ReactNode, useEffect, useRef, useState } from "react";

type IconName =
  | "arrow"
  | "bag"
  | "check"
  | "chevron"
  | "close"
  | "facebook"
  | "gift"
  | "headset"
  | "heart"
  | "instagram"
  | "menu"
  | "pin"
  | "pinterest"
  | "search"
  | "store"
  | "tag"
  | "user";

const image = (url: string, width = 900) =>
  `${url.split("?")[0]}?auto=format&fit=crop&w=${width}&q=85`;

const slug = (label: string) => label.toLowerCase().replace(/\s+/g, "-").replace("/", "");

const photos = {
  hero: image("https://images.unsplash.com/photo-1704241135858-2e10153afaec", 1500),
  stroller: image("https://images.unsplash.com/photo-1718628822302-8ec5d9b4fdef"),
  nursery: image("https://images.unsplash.com/photo-1642685464968-5d85bb7cffe0"),
  toys: image("https://images.unsplash.com/photo-1572540998592-5f2827735619"),
  apparel: image("https://images.unsplash.com/photo-1766918780916-228d10b071be"),
  essentials: image("https://images.unsplash.com/photo-1777397660834-67c6d0eabe15"),
  sleep: image("https://images.unsplash.com/photo-1542387960-f8197d82db42"),
  crib: image("https://images.unsplash.com/photo-1547175116-94c24f0c4b09"),
  family: image("https://images.unsplash.com/photo-1681949289661-015c83d00ab9", 1200),
};

const categories = [
  { name: "Strollers", image: photos.stroller },
  { name: "Car Seats", image: photos.hero },
  { name: "Nursery", image: photos.nursery },
  { name: "Feeding", image: photos.essentials },
  { name: "Baby Gear", image: photos.apparel },
  { name: "Toys & Play", image: photos.toys },
];

const products = [
  {
    brand: "UPPAbaby",
    name: "Vista V3 Stroller",
    price: "$999.99",
    compare: "",
    badge: "Best seller",
    image: "/assets/campaign-uppababy.jpg",
  },
  {
    brand: "Nuna",
    name: "PIPA Aire RX Infant Car Seat",
    price: "$550.00",
    compare: "",
    badge: "New",
    image: "/assets/campaign-carseat.jpg",
  },
  {
    brand: "Oeuf",
    name: "Classic Convertible Crib",
    price: "$895.00",
    compare: "$995.00",
    badge: "Sale",
    image: photos.crib,
  },
  {
    brand: "PlanToys",
    name: "Wooden Ride-On Toy",
    price: "$129.00",
    compare: "",
    badge: "",
    image: photos.toys,
  },
];

const catalogProducts = [
  ...products.map((p, i) => ({
    ...p,
    category: ["Strollers", "Car Seats", "Nursery", "Toys & Play"][i] ?? "Baby Gear",
  })),
  { brand: "Cybex", name: "Aton G Swivel SensorSafe Car Seat", price: "$449.95", compare: "", badge: "Best seller", image: "/assets/campaign-carseat.jpg", category: "Car Seats" },
  { brand: "UPPAbaby", name: "Cruz V2 Stroller", price: "$699.99", compare: "", badge: "", image: "/assets/campaign-uppababy.jpg", category: "Strollers" },
  { brand: "Nuna", name: "TRIV next Travel Stroller", price: "$750.00", compare: "", badge: "New", image: "/assets/campaign-nuna.jpg", category: "Strollers" },
  { brand: "Stokke", name: "Tripp Trapp High Chair", price: "$399.00", compare: "", badge: "", image: photos.essentials, category: "Feeding" },
  { brand: "Bugaboo", name: "Butterfly Compact Stroller", price: "$449.00", compare: "", badge: "", image: photos.stroller, category: "Strollers" },
  { brand: "Maxi-Cosi", name: "Emme 360 Rotating Car Seat", price: "$449.99", compare: "$499.99", badge: "Sale", image: "/assets/campaign-carseat.jpg", category: "Car Seats" },
  { brand: "Doona", name: "Infant Car Seat & Stroller", price: "$550.00", compare: "", badge: "", image: "/assets/campaign-nuna.jpg", category: "Car Seats" },
  { brand: "Veer", name: "All-Terrain Cruiser Wagon", price: "$699.00", compare: "", badge: "", image: "/assets/campaign-nursery.jpg", category: "Baby Gear" },
];

type MegaColumn = {
  heading: string;
  viewAll?: boolean;
  items: string[];
};

type MegaPromo = {
  eyebrow: string;
  title: string;
  description: string;
  cta: string;
  image: string;
  href: string;
};

type NavItem = {
  label: string;
  children: string[];
  mega?: {
    columns: MegaColumn[];
    promos: MegaPromo[];
  };
};

const nurseryPromo: MegaPromo = {
  eyebrow: "A space to grow",
  title: "Build the nursery",
  description: "Thoughtful pieces for little beginnings.",
  cta: "Explore nursery",
  image: photos.nursery,
  href: "#catalog",
};

const strollerPromo: MegaPromo = {
  eyebrow: "Ready for your next outing",
  title: "Compact & lightweight",
  description: "Find your everyday stroller.",
  cta: "Shop strollers",
  image: photos.stroller,
  href: "#catalog",
};

const shoppingNav: NavItem[] = [
  { label: "Sale", children: [] },
  {
    label: "Car Seats",
    children: ["Infant Car Seats", "Convertible Car Seats", "Booster Seats", "Car Seat Accessories", "Car Seat Sales"],
    mega: {
      columns: [
        { heading: "Car Seats", viewAll: true, items: ["Infant Car Seats", "Convertible Car Seats", "Booster Seats"] },
        { heading: "Accessories", items: ["Car Seat Accessories"] },
        { heading: "Offers", items: ["Car Seat Sales"] },
      ],
      promos: [strollerPromo, nurseryPromo],
    },
  },
  {
    label: "Strollers",
    children: ["Full-Size Strollers", "Compact Strollers", "Travel Systems", "Double Strollers", "Stroller-Wagon", "Jogging Strollers", "Stroller Accessories", "Bicycle Trailers", "Stroller Sale"],
    mega: {
      columns: [
        { heading: "Strollers", viewAll: true, items: ["Full-Size Strollers", "Compact Strollers", "Travel Systems", "Double Strollers"] },
        { heading: "Specialty Strollers", items: ["Stroller-Wagon", "Jogging Strollers", "Bicycle Trailers"] },
        { heading: "More", items: ["Stroller Accessories", "Stroller Sale"] },
      ],
      promos: [strollerPromo, nurseryPromo],
    },
  },
  {
    label: "Gear",
    children: ["Diaper Bag", "Baby Carriers & Slings", "Swings & Bouncers", "Playards & Travel Cribs", "Activity Centers & Jumpers", "Walkers & Activity Tablets", "Monitors", "Safety & Child Proofing", "Travel Accessories"],
    mega: {
      columns: [
        { heading: "Baby Gear", viewAll: true, items: ["Diaper Bag", "Baby Carriers & Slings", "Swings & Bouncers", "Playards & Travel Cribs"] },
        { heading: "Play & Activity", items: ["Activity Centers & Jumpers", "Walkers & Activity Tablets"] },
        { heading: "Safety & Travel", items: ["Monitors", "Safety & Child Proofing", "Travel Accessories"] },
      ],
      promos: [strollerPromo, nurseryPromo],
    },
  },
  {
    label: "Feeding",
    children: ["Bottle Feeding", "Breastfeeding", "Food Prep & Storage", "Pacifiers & Accessories", "Teethers & Accessories", "High Chairs", "Booster Seats", "Sippy & Training Cups", "Bibs & Burp Cloths", "Kitchen Cleaning", "Dishes & Utensils", "Kid Backpacks & Lunch Bags", "Mealtime Play & Placemats"],
    mega: {
      columns: [
        { heading: "Feeding", viewAll: true, items: ["Bottle Feeding", "Breastfeeding", "Food Prep & Storage", "Pacifiers & Accessories", "Teethers & Accessories"] },
        { heading: "Seating & Cups", items: ["High Chairs", "Booster Seats", "Sippy & Training Cups", "Bibs & Burp Cloths"] },
        { heading: "Mealtime & Clean", items: ["Kitchen Cleaning", "Dishes & Utensils", "Kid Backpacks & Lunch Bags", "Mealtime Play & Placemats"] },
      ],
      promos: [strollerPromo, nurseryPromo],
    },
  },
  {
    label: "Bath & Potty",
    children: ["Bath Tubs", "Bath Safety & Organization", "Bath Toys", "Wash Cloths & Hooded Towels", "Cleaning Products", "Potty Training", "Step Stools", "Grooming & Hygiene", "Skin & Hair Care", "First Aid"],
    mega: {
      columns: [
        { heading: "Bath", viewAll: true, items: ["Bath Tubs", "Bath Safety & Organization", "Bath Toys", "Wash Cloths & Hooded Towels"] },
        { heading: "Potty & Cleaning", items: ["Potty Training", "Step Stools", "Cleaning Products"] },
        { heading: "Care & Hygiene", items: ["Grooming & Hygiene", "Skin & Hair Care", "First Aid"] },
      ],
      promos: [strollerPromo, nurseryPromo],
    },
  },
  {
    label: "Toys",
    children: ["Infant Toys (0-12M)", "Toddler Toys (1-3)", "Bath Toys", "Dolls & Doll Houses", "Stuffed Animals", "Building and Stacking Toys", "Musical Instrument", "Scooters, Bikes, & Ride-On", "Puzzles & Games", "Learning & S.T.E.M", "Books & Music", "Arts & Crafts", "Pretend Play", "Tables & Chairs", "Toy Storage", "Outdoor Play"],
    mega: {
      columns: [
        { heading: "Toys & Play", viewAll: true, items: ["Infant Toys (0-12M)", "Toddler Toys (1-3)", "Bath Toys", "Dolls & Doll Houses", "Stuffed Animals", "Building and Stacking Toys"] },
        { heading: "Active & Learning", items: ["Musical Instrument", "Scooters, Bikes, & Ride-On", "Puzzles & Games", "Learning & S.T.E.M", "Books & Music"] },
        { heading: "Creative & Playroom", items: ["Arts & Crafts", "Pretend Play", "Tables & Chairs", "Toy Storage", "Outdoor Play"] },
      ],
      promos: [
        {
          eyebrow: "A little more wonder",
          title: "Time to play",
          description: "Discover new ways to learn and explore.",
          cta: "Shop toys",
          image: photos.toys,
          href: "#catalog",
        },
        nurseryPromo,
      ],
    },
  },
  {
    label: "Clothing",
    children: ["Onesies", "Pajamas", "Sleepers", "Tops", "Bottoms", "Rompers", "Dresses", "Bloomers", "Hats", "Mitts", "Booties", "Outerwear", "Swimwear", "Cloth Diaper & Accessories"],
    mega: {
      columns: [
        { heading: "Everyday Wear", viewAll: true, items: ["Onesies", "Pajamas", "Sleepers", "Tops", "Bottoms"] },
        { heading: "Outfits & Outerwear", items: ["Rompers", "Dresses", "Bloomers", "Outerwear", "Swimwear"] },
        { heading: "Accessories & Diapers", items: ["Hats", "Mitts", "Booties", "Cloth Diaper & Accessories"] },
      ],
      promos: [
        {
          eyebrow: "Soft layers, little adventures",
          title: "Made for every day",
          description: "Comfort from playtime to bedtime.",
          cta: "Shop clothing",
          image: photos.apparel,
          href: "#catalog",
        },
        nurseryPromo,
      ],
    },
  },
  {
    label: "Shoes",
    children: ["Boy Shoes", "Girl Shoes"],
    mega: {
      columns: [
        { heading: "Shoes", viewAll: true, items: ["Boy Shoes", "Girl Shoes"] },
        { heading: "", items: [] },
        { heading: "", items: [] },
      ],
      promos: [
        {
          eyebrow: "For every little step",
          title: "Little feet, big days",
          description: "Find their next favorite pair.",
          cta: "Shop shoes",
          image: photos.essentials,
          href: "#catalog",
        },
        nurseryPromo,
      ],
    },
  },
];

const utilityNav = [
  "Home",
  "Catalog",
  "Blog",
  "About us",
  "Brand List",
  "Rewards",
  "Baby Registry",
  "UPPAbaby Select Your Style",
];

const brands = [
  { id: "uppababy", name: "UPPAbaby", href: "#uppababy" },
  { id: "nuna", name: "Nuna", href: "#nuna" },
  { id: "veer", name: "Veer", href: "#veer" },
  { id: "doona", name: "Doona", href: "#doona" },
  { id: "maxi-cosi", name: "Maxi-Cosi", href: "#maxi-cosi" },
  { id: "babyzen", name: "BABYZEN", href: "#babyzen" },
  { id: "stokke", name: "Stokke", href: "#stokke" },
  { id: "bob-gear", name: "BOB Gear", href: "#bob-gear" },
  { id: "bugaboo", name: "Bugaboo", href: "#bugaboo" },
  { id: "cybex", name: "Cybex", href: "#cybex" },
];

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    bag: <><path d="M5 8h14l-1 12H6L5 8Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    chevron: <path d="m7 10 5 5 5-5" />,
    close: <><path d="m6 6 12 12" /><path d="M18 6 6 18" /></>,
    facebook: <path fill="currentColor" stroke="none" d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />,
    gift: <><rect x="3" y="8" width="18" height="4" rx="1" /><path d="M5 12v8h14v-8M12 8v12" /></>,
    headset: <><path d="M4 13v-1a8 8 0 0 1 16 0v1" /><rect x="2" y="13" width="4" height="6" rx="2" /><rect x="18" y="13" width="4" height="6" rx="2" /></>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />,
    instagram: <path fill="currentColor" stroke="none" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069Zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073Zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881Z" />,
    menu: <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>,
    pin: <><path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10Z" /><circle cx="12" cy="11" r="2" /></>,
    pinterest: <path fill="currentColor" stroke="none" d="M12.017 2C6.486 2 2 6.486 2 12.017c0 4.242 2.636 7.868 6.357 9.327-.088-.792-.167-2.008.035-2.874.182-.78 1.172-4.97 1.172-4.97s-.299-.6-.299-1.486c0-1.392.807-2.432 1.812-2.432.854 0 1.267.641 1.267 1.41 0 .859-.547 2.143-.829 3.334-.236.996.5 1.808 1.482 1.808 1.779 0 3.146-1.876 3.146-4.583 0-2.396-1.722-4.072-4.181-4.072-2.848 0-4.52 2.136-4.52 4.344 0 .86.331 1.783.745 2.284a.3.3 0 0 1 .069.288c-.076.315-.245.996-.278 1.135-.044.183-.145.222-.335.134-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.967-.527-2.292-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 5.531 0 10.017-4.486 10.017-10.017C22.034 6.486 17.548 2 12.017 2Z" />,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    store: <><path d="M4 10v10h16V10M3 10l2-6h14l2 6" /><path d="M8 20v-6h4v6" /></>,
    tag: <><path d="M20.59 13.41 13.42 20.58a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82Z" /><circle cx="7" cy="7" r="1" fill="currentColor" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
  };

  return (
    <svg
      aria-hidden="true"
      fill="none"
      height={size}
      viewBox="0 0 24 24"
      width={size}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
    >
      {paths[name]}
    </svg>
  );
}

function Logo({ light = false }: { light?: boolean }) {
  return (
    <a className="logo" href="#home" aria-label="Buttercup Baby home">
      <img src={light ? "/assets/logo.svg" : "/assets/logo-navbar.png"} alt="Buttercup Baby" width={168} height={82} />
    </a>
  );
}

function SectionHeader({
  eyebrow,
  title,
  action,
}: {
  eyebrow?: string;
  title: string;
  action?: string;
}) {
  return (
    <div className="section-header">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2>{title}</h2>
      </div>
      {action && (
        <a className="text-link" href="#products">
          {action} <Icon name="arrow" size={17} />
        </a>
      )}
    </div>
  );
}

function ProductCard({ product }: { product: (typeof products)[number] }) {
  const [saved, setSaved] = useState(false);
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img src={product.image} alt={product.name} />
        {product.badge && (
          <span className={`badge badge-${product.badge.toLowerCase().replace(" ", "-")}`}>
            {product.badge}
          </span>
        )}
        <button
          className={`favorite ${saved ? "is-saved" : ""}`}
          type="button"
          aria-label={saved ? `Remove ${product.name} from favorites` : `Save ${product.name} to favorites`}
          aria-pressed={saved}
          onClick={() => setSaved(!saved)}
        >
          <Icon name="heart" size={19} />
        </button>
      </div>
      <div className="product-copy">
        <p className="product-brand">{product.brand}</p>
        <h3><a href="#product">{product.name}</a></h3>
        <div className="price-row">
          <span className={product.compare ? "price-sale" : ""}>{product.price}</span>
          {product.compare && <del>{product.compare}</del>}
        </div>
      </div>
    </article>
  );
}

function ProductDetail({ onAddToCart }: { onAddToCart: () => void }) {
  const media = ["/assets/campaign-carseat.jpg", photos.essentials, photos.nursery];
  const [activeMedia, setActiveMedia] = useState(0);
  const [selectedColor, setSelectedColor] = useState("Moon Black");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const addToCart = () => {
    onAddToCart();
    setAdded(true);
  };

  return (
    <main className="pdp">
      <div className="pdp-breadcrumb page-width">
        <a href="#home">Home</a><span>/</span><a href="#catalog">Car Seats</a><span>/</span>
        <span>Cybex Aton G Swivel</span>
      </div>
      <div className="page-width">
        <a className="pdp-back-compact" href="#catalog">← Back to Car Seats</a>
      </div>

      <section className="pdp-main page-width">
        <div className="pdp-media">
          <div className="pdp-main-image">
            <img src={media[activeMedia]} alt="Cybex Aton G Swivel SensorSafe Infant Car Seat in Moon Black" />
          </div>
          <div className="pdp-thumbnails" aria-label="Product media">
            {media.map((item, index) => (
              <button
                className={activeMedia === index ? "is-active" : ""}
                key={item}
                onClick={() => setActiveMedia(index)}
                type="button"
                aria-label={`View product image ${index + 1}`}
                aria-pressed={activeMedia === index}
              >
                <img src={item} alt="" />
              </button>
            ))}
          </div>
        </div>

        <div className="pdp-purchase">
          <p className="product-brand">Cybex</p>
          <h1>Cybex Aton G Swivel SensorSafe Infant Car Seat</h1>
          <p className="pdp-sku">Moon Black</p>
          <p className="pdp-price">$449.95</p>
          <p className="availability"><span /> In stock and ready to ship</p>

          <fieldset className="variant-fieldset">
            <legend>Color: <strong>{selectedColor}</strong></legend>
            <div className="variant-options">
              {["Moon Black", "Lava Grey"].map((color) => (
                <button
                  className={selectedColor === color ? "is-selected" : ""}
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  type="button"
                  aria-pressed={selectedColor === color}
                >
                  <span className={color === "Moon Black" ? "swatch-black" : "swatch-grey"} />
                  {color}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="purchase-row">
            <div className="quantity">
              <span>Quantity</span>
              <div>
                <button type="button" onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Decrease quantity">−</button>
                <output aria-label="Quantity">{quantity}</output>
                <button type="button" onClick={() => setQuantity(quantity + 1)} aria-label="Increase quantity">+</button>
              </div>
            </div>
            <button className="button button-primary add-to-cart" type="button" onClick={addToCart}>
              {added ? "Added to bag" : "Add to bag"}
            </button>
          </div>

          <div className="purchase-notes">
            <p>Authorized Retailer · Full Warranty · Free shipping $75+</p>
            <p>Hands-on fit checks &amp; in-store support in Pasadena</p>
          </div>
        </div>
      </section>

      <section className="pdp-information page-width">
        {[
          {
            title: "Product details",
            content: "Rotate 180° with one hand to lift your baby in and out effortlessly—without waking them. Built with linear side-impact protection and SensorSafe safety alerts (4–35 lbs).",
          },
          {
            title: "Tech specs",
            content: "Age range, child height, child weight, and product group will be mapped from existing product content or confirmed Shopify metafields.",
          },
          {
            title: "Functions",
            content: "Supports the product’s existing feature list, including installation, carrying, canopy, and safety information.",
          },
          {
            title: "Care instructions",
            content: "Care content will be presented from the current product record without truncation.",
          },
          {
            title: "Compatible with",
            content: "Compatible bases, accessories, covers, and stroller systems will appear here when supplied by current Shopify data.",
          },
        ].map((item, index) => (
          <details key={item.title} open={index === 0}>
            <summary>{item.title}<Icon name="chevron" size={18} /></summary>
            <p>{item.content}</p>
          </details>
        ))}
      </section>

      <section className="reviews-section page-width">
        <div>
          <p className="eyebrow">Customer reviews</p>
          <h2>Reviews</h2>
        </div>
        <p>The existing Shopify review integration will render in this reserved area.</p>
      </section>

      <section className="pdp-recommendations">
        <div className="page-width">
          <SectionHeader title="You may also like" />
          <div className="product-grid">
            {products.map((product) => <ProductCard product={product} key={product.name} />)}
          </div>
          <a className="back-link" href="#car-seats"><Icon name="arrow" size={17} /> Back to Car Seats</a>
        </div>
      </section>
    </main>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState<string | null>(null);
  const [cartCount, setCartCount] = useState(2);
  const [cartOpen, setCartOpen] = useState(false);
  const [activeWidget, setActiveWidget] = useState<"discount" | "rewards" | null>(null);
  const [cartQty1, setCartQty1] = useState(1);
  const [cartQty2, setCartQty2] = useState(1);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [page, setPage] = useState(() => window.location.hash.replace("#", "") || "home");
  const [headerHidden, setHeaderHidden] = useState(false);
  const [headerElevated, setHeaderElevated] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setHeaderElevated(y > 24);
      if (y <= 110) {
        setHeaderHidden(false);
      } else if (y > lastScrollY.current + 6) {
        setHeaderHidden(true);
      } else if (y < lastScrollY.current - 4) {
        setHeaderHidden(false);
      }
      lastScrollY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const [catalogCategory, setCatalogCategory] = useState<string | null>(null);
  const [catalogBrands, setCatalogBrands] = useState<string[]>([]);
  const [catalogTypes, setCatalogTypes] = useState<string[]>([]);
  const [catalogSort, setCatalogSort] = useState<"featured" | "price-asc" | "price-desc" | "alpha">("featured");
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [blogTopic, setBlogTopic] = useState("All Articles");
  const [activeArticle, setActiveArticle] = useState<null | { cat: string; title: string; img: string; body: string }>(null);
  const [regFirst, setRegFirst] = useState("");
  const [regLast, setRegLast] = useState("");
  const skipNextCatalogReset = useRef(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen || cartOpen ? "hidden" : "";
    if (menuOpen) setHeaderHidden(false);
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen, cartOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setMobileSubmenu(null);
        setCartOpen(false);
        setActiveWidget(null);
        if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const toggleFilter = (list: string[], setList: (next: string[]) => void, value: string) => {
    setList(list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);
  };

  const clearCatalogFilters = () => {
    setCatalogCategory(null);
    setCatalogBrands([]);
    setCatalogTypes([]);
    setSearchQuery("");
    setSearchInput("");
  };

  const openCatalogFiltered = (opts: { category?: string | null; brand?: string | null; query?: string }) => {
    skipNextCatalogReset.current = true;
    setCatalogCategory(opts.category ?? null);
    setCatalogBrands(opts.brand ? [opts.brand] : []);
    setCatalogTypes([]);
    setSearchQuery(opts.query ?? "");
    setPage("catalog");
    window.location.hash = "catalog";
    setMenuOpen(false);
    setMobileSubmenu(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const mapNavToCatalogCategory = (label: string): string | null => {
    const map: Record<string, string> = {
      "Car Seats": "Car Seats",
      Strollers: "Strollers",
      Gear: "Baby Gear",
      Feeding: "Feeding",
      Toys: "Toys & Play",
      Nursery: "Nursery",
    };
    return map[label] ?? null;
  };

  const parsePrice = (p: string) => Number(p.replace(/[^0-9.]/g, "")) || 0;

  const filteredCatalogProducts = catalogProducts
    .filter((item) => {
      const matchCategory = !catalogCategory || item.category === catalogCategory;
      const matchBrand = catalogBrands.length === 0 || catalogBrands.includes(item.brand);
      const matchType = catalogTypes.length === 0 || catalogTypes.includes(item.category);
      const q = searchQuery.trim().toLowerCase();
      const matchSearch = !q || item.name.toLowerCase().includes(q) || item.brand.toLowerCase().includes(q) || item.category.toLowerCase().includes(q);
      return matchCategory && matchBrand && matchType && matchSearch;
    })
    .sort((a, b) => {
      if (catalogSort === "price-asc") return parsePrice(a.price) - parsePrice(b.price);
      if (catalogSort === "price-desc") return parsePrice(b.price) - parsePrice(a.price);
      if (catalogSort === "alpha") return a.name.localeCompare(b.name);
      return 0;
    });

  useEffect(() => {
    const updatePage = () => {
      const h = window.location.hash.replace("#", "") || "home";
      if (["home", "product", "catalog", "blog", "about-us", "brand-list", "baby-registry", "uppababy-select-your-style"].includes(h)) {
        setPage(h);
        setActiveArticle(null);
        if (h === "catalog") {
          if (skipNextCatalogReset.current) {
            skipNextCatalogReset.current = false;
          } else {
            setCatalogCategory(null);
            setCatalogBrands([]);
            setCatalogTypes([]);
            setSearchQuery("");
            setSearchInput("");
          }
        }
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      setMenuOpen(false);
      setMobileSubmenu(null);
    };
    window.addEventListener("hashchange", updatePage);
    return () => window.removeEventListener("hashchange", updatePage);
  }, []);

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    openCatalogFiltered({ query: searchInput.trim() });
  };

  const subscribe = (event: FormEvent) => {
    event.preventDefault();
    if (email.trim()) setSubscribed(true);
  };

  return (
    <div className="site-shell">
      <div className="announcement">
        <p>Complimentary shipping on orders over $75</p>
        <a href="#store">Visit our Pasadena store <Icon name="arrow" size={14} /></a>
      </div>

      <header className={`header ${headerHidden ? "is-hidden" : ""} ${headerElevated ? "is-elevated" : ""}`}>
        <nav className="utility-nav desktop-only" aria-label="Utility navigation">
          <div className="page-width">
            {utilityNav.map((item) => {
              const target = slug(item);
              return (
                <a
                  className={`${item === "UPPAbaby Select Your Style" ? "utility-featured" : ""} ${page === target ? "is-active" : ""}`}
                  href={`#${target}`}
                  key={item}
                  onClick={(e) => {
                    if (item === "Rewards") {
                      e.preventDefault();
                      setActiveWidget("rewards");
                    }
                  }}
                >
                  {item}
                </a>
              );
            })}
          </div>
        </nav>
        <div className="header-main page-width">
          <button
            className="icon-btn mobile-only"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            type="button"
          >
            <Icon name="menu" size={23} />
          </button>
          <Logo />
          <form className="search" role="search" onSubmit={handleSearchSubmit}>
            <Icon name="search" size={19} />
            <input
              aria-label="Search products"
              placeholder="Search strollers, car seats, brands..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
            <button type="submit">Search</button>
          </form>
          <div className="header-actions">
            <a className="header-action" href="#account" aria-label="Account">
              <Icon name="user" size={21} />
            </a>
            <a
              className="header-action bag-link"
              href="#cart"
              aria-label="Shopping bag"
              onClick={(e) => {
                e.preventDefault();
                setCartOpen(true);
              }}
            >
              <Icon name="bag" size={22} />
              <b>{cartCount}</b>
            </a>
          </div>
        </div>
        <div className="mobile-search-wrap mobile-only">
          <form className="mobile-search" role="search" onSubmit={handleSearchSubmit}>
            <Icon name="search" size={16} />
            <input
              aria-label="Search products"
              placeholder="Search strollers, car seats, brands..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
          </form>
        </div>
        <nav className="desktop-nav desktop-only" aria-label="Primary navigation">
          <div className="page-width desktop-nav-row">
            {shoppingNav.map((item) => (
              <div className={`desktop-nav-item ${item.mega ? "has-mega" : ""}`} key={item.label}>
                <a
                  className={`desktop-nav-link ${item.label === "Sale" ? "sale-nav" : ""}`}
                  href="#catalog"
                  aria-haspopup={item.mega ? "true" : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    openCatalogFiltered({ category: mapNavToCatalogCategory(item.label) });
                  }}
                >
                  {item.label}
                  {item.mega && <Icon name="chevron" size={13} />}
                </a>
                {item.mega && (
                  <div className="mega-dropdown" role="region" aria-label={`${item.label} menu`}>
                    <div className="mega-dropdown__inner page-width">
                      {item.mega.columns.map((col, colIdx) => (
                        <div className="mega-col" key={`${item.label}-col-${colIdx}`}>
                          <div className="mega-col__head">
                            <p className="mega-col__title">{col.heading}</p>
                            {col.viewAll ? (
                              <a
                                className="mega-col__viewall"
                                href="#catalog"
                                onClick={(e) => {
                                  e.preventDefault();
                                  openCatalogFiltered({ category: mapNavToCatalogCategory(item.label) });
                                }}
                              >
                                View all <span aria-hidden="true">›</span>
                              </a>
                            ) : (
                              <span className="mega-col__spacer" aria-hidden="true" />
                            )}
                          </div>
                          <ul className="mega-col__list">
                            {col.items.map((link) => (
                              <li key={link}>
                                <a
                                  href="#catalog"
                                  onClick={(e) => {
                                    e.preventDefault();
                                    openCatalogFiltered({ category: mapNavToCatalogCategory(item.label) });
                                  }}
                                >
                                  {link}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                      {item.mega.promos.map((promo) => (
                        <a
                          className="mega-promo"
                          href={promo.href}
                          key={promo.title}
                          onClick={(e) => {
                            e.preventDefault();
                            openCatalogFiltered({ category: promo.title.includes("nursery") ? "Nursery" : mapNavToCatalogCategory(item.label) });
                          }}
                        >
                          <img src={promo.image} alt={promo.title} />
                          <div className="mega-promo__scrim">
                            <span className="mega-promo__eyebrow">{promo.eyebrow}</span>
                            <strong className="mega-promo__title">{promo.title}</strong>
                            <span className="mega-promo__desc">{promo.description}</span>
                            <span className="mega-promo__cta">{promo.cta}</span>
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </nav>
      </header>

      <div
        className={`drawer-scrim ${menuOpen ? "is-open" : ""}`}
        onClick={() => setMenuOpen(false)}
      />
      <aside className={`mobile-drawer ${menuOpen ? "is-open" : ""}`} aria-hidden={!menuOpen}>
        <div className="drawer-top">
          <Logo />
          <button className="icon-btn" onClick={() => { setMenuOpen(false); setMobileSubmenu(null); }} aria-label="Close menu" type="button">
            <Icon name="close" />
          </button>
        </div>
        {mobileSubmenu ? (
          <div className="mobile-submenu">
            <button type="button" onClick={() => setMobileSubmenu(null)}>
              <span>←</span> Back to shop
            </button>
            <p>{mobileSubmenu}</p>
            <nav aria-label={`${mobileSubmenu} navigation`}>
              <a
                href="#catalog"
                onClick={(e) => {
                  e.preventDefault();
                  openCatalogFiltered({ category: mapNavToCatalogCategory(mobileSubmenu) });
                }}
              >
                <strong>View All {mobileSubmenu}</strong><Icon name="arrow" size={18} />
              </a>
              {shoppingNav.find((item) => item.label === mobileSubmenu)?.children.map((child) => (
                <a
                  href="#catalog"
                  key={child}
                  onClick={(e) => {
                    e.preventDefault();
                    openCatalogFiltered({ category: mapNavToCatalogCategory(mobileSubmenu) });
                  }}
                >
                  {child}<Icon name="arrow" size={18} />
                </a>
              ))}
            </nav>
          </div>
        ) : (
          <>
            <p className="drawer-label">Shop</p>
            <nav aria-label="Mobile shopping navigation">
              {shoppingNav.map((item) => (
                item.children.length > 0 ? (
                  <button type="button" key={item.label} onClick={() => setMobileSubmenu(item.label)}>
                    {item.label}<Icon name="arrow" size={18} />
                  </button>
                ) : (
                  <a
                    className={item.label === "Sale" ? "sale-nav" : ""}
                    href="#catalog"
                    key={item.label}
                    onClick={(e) => {
                      e.preventDefault();
                      openCatalogFiltered({});
                    }}
                  >
                    {item.label}
                  </a>
                )
              ))}
            </nav>
            <p className="drawer-label drawer-explore-label">Explore</p>
            <nav className="drawer-explore" aria-label="Mobile utility navigation">
              {utilityNav.map((item) => (
                <a
                  href={`#${slug(item)}`}
                  key={item}
                  onClick={(e) => {
                    if (item === "Rewards") {
                      e.preventDefault();
                      setMenuOpen(false);
                      setActiveWidget("rewards");
                    } else {
                      setMenuOpen(false);
                    }
                  }}
                >
                  {item}
                </a>
              ))}
            </nav>
            <div className="drawer-account">
              <a href="#about-us" onClick={() => setMenuOpen(false)}><Icon name="user" /> Customer account</a>
              <a
                href="#cart"
                onClick={(e) => {
                  e.preventDefault();
                  setMenuOpen(false);
                  setCartOpen(true);
                }}
              >
                <Icon name="bag" /> Cart ({cartCount})
              </a>
            </div>
          </>
        )}
      </aside>

      {page === "product" ? (
        <ProductDetail onAddToCart={() => { setCartCount((count) => count + 1); setCartOpen(true); }} />
      ) : page === "catalog" ? (
        <main className="page-width subpage-wrap">
          <div style={{ fontSize: 12, color: "var(--muted)" }}>
            <a href="#home">Home</a> / Catalog{catalogCategory ? ` / ${catalogCategory}` : ""}
          </div>
          <div className="subpage-hero">
            <p className="eyebrow">Product Catalog</p>
            <h1>{catalogCategory ?? "All Products"}</h1>
            <p style={{ color: "var(--muted)", margin: 0 }}>
              Explore our full curated collection of strollers, car seats, nursery furniture, feeding essentials, baby gear, and toys.
            </p>
          </div>
          <div className="catalog-pills-row">
            {["Strollers", "Car Seats", "Nursery", "Feeding", "Baby Gear", "Toys & Play"].map((pill) => (
              <button
                type="button"
                className={`catalog-pill ${catalogCategory === pill ? "is-active" : ""}`}
                key={pill}
                onClick={() => setCatalogCategory(catalogCategory === pill ? null : pill)}
              >
                {pill}
              </button>
            ))}
          </div>
          <div className="catalog-toolbar">
            <span>
              <strong>{filteredCatalogProducts.length}</strong> {filteredCatalogProducts.length === 1 ? "product" : "products"}
              {searchQuery ? <> for &ldquo;{searchQuery}&rdquo;</> : null}
            </span>
            <label style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 13 }}>
              <span>Sort by:</span>
              <select
                value={catalogSort}
                onChange={(e) => setCatalogSort(e.target.value as typeof catalogSort)}
                style={{ background: "#fbf9f5", border: "1px solid var(--line)", borderRadius: 8, padding: "6px 10px", fontSize: 13, fontWeight: 600, color: "var(--ink)", cursor: "pointer" }}
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="alpha">Alphabetical: A–Z</option>
              </select>
            </label>
          </div>
          <div className="catalog-body">
            <aside className="catalog-sidebar">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h3>Filters</h3>
                <button
                  type="button"
                  onClick={clearCatalogFilters}
                  style={{ background: "transparent", border: 0, cursor: "pointer", fontSize: 12, color: "var(--muted)", textDecoration: "underline", padding: 0 }}
                >
                  Clear all
                </button>
              </div>
              <div className="catalog-filter-group">
                <strong>Brand</strong>
                {["Bugaboo", "Cybex", "Doona", "Maxi-Cosi", "Nuna", "Oeuf", "PlanToys", "Stokke", "UPPAbaby", "Veer"].map((b) => (
                  <label key={b} style={{ display: "flex", gap: 8, alignItems: "center", cursor: "pointer" }}>
                    <input
                      type="checkbox"
                      checked={catalogBrands.includes(b)}
                      onChange={() => toggleFilter(catalogBrands, setCatalogBrands, b)}
                    />
                    {b}
                  </label>
                ))}
              </div>
              <div className="catalog-filter-group">
                <strong>Category</strong>
                {["Strollers", "Car Seats", "Nursery", "Feeding", "Baby Gear", "Toys & Play"].map((t) => (
                  <label key={t} style={{ display: "flex", gap: 8, alignItems: "center", cursor: "pointer" }}>
                    <input
                      type="checkbox"
                      checked={catalogTypes.includes(t)}
                      onChange={() => toggleFilter(catalogTypes, setCatalogTypes, t)}
                    />
                    {t}
                  </label>
                ))}
              </div>
            </aside>
            <div style={{ display: "grid", gap: 24 }}>
              {filteredCatalogProducts.length === 0 ? (
                <div className="subpage-card" style={{ textAlign: "center", padding: "48px 24px", display: "grid", gap: 12, justifyItems: "center" }}>
                  <h2 style={{ fontFamily: "var(--serif)", fontSize: 28, fontWeight: 400, margin: 0 }}>No products found</h2>
                  <p style={{ color: "var(--muted)", margin: 0, maxWidth: 420 }}>
                    No items match your current filter selection. Reset filters to browse our full curated catalog.
                  </p>
                  <button type="button" className="button button-primary" onClick={clearCatalogFilters}>
                    Clear all filters
                  </button>
                </div>
              ) : (
                <div className="product-grid">
                  {filteredCatalogProducts.map((product) => <ProductCard product={product} key={product.name} />)}
                </div>
              )}
            </div>
          </div>
        </main>
      ) : page === "blog" ? (
        (() => {
          const blogArticles = [
            {
              cat: "Stroller Guides",
              title: "UPPAbaby Vista V3 vs. Cruz V2: Which Stroller Fits Your Family?",
              img: "/assets/campaign-uppababy.jpg",
              body: "Compare weight, one-step fold size, bassinet compatibility, and single-to-double configurations. Visit our Pasadena showroom at Paseo Colorado to test-push both models side by side and check trunk fit in your car.",
            },
            {
              cat: "Car Seat Safety",
              title: "Infant vs. Convertible Car Seats: When to Transition",
              img: "/assets/campaign-carseat.jpg",
              body: "Learn the exact height and weight milestones for transitioning from an infant carrier like the Nuna PIPA Aire RX or Cybex Aton G Swivel to a rear-facing convertible car seat.",
            },
            {
              cat: "Nursery Design",
              title: "Designing a Calm, Non-Toxic Nursery with Solid Wood Cribs",
              img: "/assets/campaign-nursery.jpg",
              body: "Look for GREENGUARD Gold certification, FSC-certified solid woods, and low-VOC finishes. Our Pasadena team helps pair cribs, gliders, and breathable mattresses that grow with your child.",
            },
            {
              cat: "New Parent Tips",
              title: "Your Essential Hospital Bag & Newborn Checklist",
              img: "/assets/campaign-nuna.jpg",
              body: "Skip the clutter with our curated essentials checklist: properly installed infant car seat, soft organic swaddles, feeding basics, and lightweight travel gear ready for day one.",
            },
          ];
          const visibleArticles = blogTopic === "All Articles"
            ? blogArticles
            : blogArticles.filter((a) => a.cat === blogTopic);
          return (
            <main className="page-width subpage-wrap">
              <div style={{ fontSize: 12, color: "var(--muted)" }}>
                <a href="#home">Home</a> / <a href="#blog" onClick={(e) => { e.preventDefault(); setActiveArticle(null); }}>Blog</a>
                {activeArticle ? ` / ${activeArticle.title}` : ""}
              </div>
              {activeArticle ? (
                <article className="subpage-card" style={{ display: "grid", gap: 20, padding: 36, maxWidth: 880 }}>
                  <button
                    type="button"
                    className="pdp-back-compact"
                    style={{ justifySelf: "start", cursor: "pointer" }}
                    onClick={() => setActiveArticle(null)}
                  >
                    ← Back to Journal
                  </button>
                  <p className="eyebrow" style={{ margin: 0 }}>{activeArticle.cat}</p>
                  <h1 style={{ fontFamily: "var(--serif)", fontSize: "clamp(30px, 3.6vw, 44px)", fontWeight: 400, margin: 0, lineHeight: 1.1 }}>{activeArticle.title}</h1>
                  <img src={activeArticle.img} alt={activeArticle.title} style={{ width: "100%", maxHeight: 420, objectFit: "cover", borderRadius: 14 }} />
                  <p style={{ fontSize: 16, lineHeight: 1.75, color: "var(--ink)", margin: 0 }}>{activeArticle.body}</p>
                  <div>
                    <a className="button button-primary" href="#catalog">Explore Related Gear</a>
                  </div>
                </article>
              ) : (
                <>
                  <div className="subpage-hero">
                    <p className="eyebrow">Journal &amp; Buying Guides</p>
                    <h1>The Buttercup Journal</h1>
                    <p style={{ color: "var(--muted)", margin: 0 }}>Expert stroller comparisons, car seat safety tips, and nursery inspiration from our Pasadena team.</p>
                  </div>
                  <div className="catalog-pills-row">
                    {["All Articles", "Stroller Guides", "Car Seat Safety", "Nursery Design", "New Parent Tips"].map((pill) => (
                      <button
                        type="button"
                        className={`catalog-pill ${blogTopic === pill ? "is-active" : ""}`}
                        key={pill}
                        onClick={() => setBlogTopic(pill)}
                      >
                        {pill}
                      </button>
                    ))}
                  </div>
                  {blogTopic === "All Articles" && (
                    <article className="blog-featured">
                      <img src={blogArticles[0].img} alt={blogArticles[0].title} />
                      <div className="blog-featured__body">
                        <p className="eyebrow">Featured Guide · {blogArticles[0].cat}</p>
                        <h2>{blogArticles[0].title}</h2>
                        <p style={{ color: "var(--muted)", margin: 0, lineHeight: 1.6 }}>{blogArticles[0].body}</p>
                        <button type="button" className="button button-primary" onClick={() => setActiveArticle(blogArticles[0])}>Read article</button>
                      </div>
                    </article>
                  )}
                  <div className="subpage-grid-3">
                    {(blogTopic === "All Articles" ? blogArticles.slice(1) : visibleArticles).map((a) => (
                      <article className="more-love-card" key={a.title}>
                        <div className="more-love-card__media"><img src={a.img} alt={a.title} /></div>
                        <div className="more-love-card__body">
                          <p className="eyebrow" style={{ margin: 0 }}>{a.cat}</p>
                          <h3>{a.title}</h3>
                          <button
                            type="button"
                            onClick={() => setActiveArticle(a)}
                            style={{ background: "transparent", border: 0, padding: 0, textAlign: "left", cursor: "pointer", fontSize: 13, fontWeight: 600, color: "var(--plum)", marginTop: 8 }}
                          >
                            Read more →
                          </button>
                        </div>
                      </article>
                    ))}
                  </div>
                </>
              )}
            </main>
          );
        })()
      ) : page === "uppababy-select-your-style" ? (
        <main className="page-width subpage-wrap">
          <div style={{ fontSize: 12, color: "var(--muted)" }}><a href="#home">Home</a> / UPPAbaby Select Your Style</div>
          <article className="campaign-card" style={{ minHeight: 340 }}>
            <img className="campaign-card__img campaign-card__img--uppababy" src="/assets/campaign-uppababy.jpg" alt="UPPAbaby Select Your Style" />
            <div className="campaign-card__scrim campaign-card__scrim--left">
              <div className="campaign-card__copy">
                <p className="campaign-card__eyebrow">UPPAbaby Showcase</p>
                <h1 style={{ fontFamily: "var(--serif)", fontSize: "clamp(32px, 3.6vw, 48px)", fontWeight: 400, margin: "0 0 12px", color: "#fbf9f5", lineHeight: 1.08 }}>Select Your Style</h1>
                <p>Compare UPPAbaby Vista V3, Cruz V2, and Mesa Max fashions—available for live demonstration at our Pasadena store.</p>
                <button
                  type="button"
                  className="button button-secondary"
                  style={{ background: "#fbf9f5", color: "#2e2428" }}
                  onClick={() => openCatalogFiltered({ brand: "UPPAbaby" })}
                >
                  Shop all UPPAbaby
                </button>
              </div>
            </div>
          </article>
          <div className="subpage-grid-3">
            {[
              { model: "Vista V3 Stroller", fashion: "Jake (Charcoal / Carbon)", price: "$999.99", hex: "#2b2b2e", img: "/assets/campaign-uppababy.jpg" },
              { model: "Vista V3 Stroller", fashion: "Greyson (Charcoal Melange)", price: "$999.99", hex: "#7a7d82", img: photos.stroller },
              { model: "Cruz V2 Stroller", fashion: "Gwen (Green Melange)", price: "$699.99", hex: "#5a6b5c", img: "/assets/campaign-nuna.jpg" },
            ].map((u) => (
              <article className="more-love-card" key={u.fashion}>
                <div className="more-love-card__media"><img src={u.img} alt={`${u.model} in ${u.fashion}`} /></div>
                <div className="more-love-card__body">
                  <p className="eyebrow" style={{ margin: 0 }}>UPPAbaby</p>
                  <h3>{u.model}</h3>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "var(--muted)" }}>
                    <span style={{ width: 13, height: 13, borderRadius: 99, background: u.hex, display: "inline-block" }} />
                    {u.fashion}
                  </div>
                  <div className="more-love-card__foot">
                    <strong>{u.price}</strong>
                    <a className="button button-secondary" href="#product" style={{ minHeight: 36, padding: "6px 14px", fontSize: 12 }}>Select style</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </main>
      ) : page === "about-us" ? (
        <main className="page-width subpage-wrap">
          <div style={{ fontSize: 12, color: "var(--muted)" }}><a href="#home">Home</a> / About us</div>
          <article className="campaign-card">
            <img className="campaign-card__img campaign-card__img--nuna" src="/assets/campaign-nuna.jpg" alt="Buttercup Baby Store Pasadena" />
            <div className="campaign-card__scrim campaign-card__scrim--left">
              <div className="campaign-card__copy">
                <p className="campaign-card__eyebrow">About Buttercup Baby Store</p>
                <h1 style={{ fontFamily: "var(--serif)", fontSize: "clamp(32px, 3.6vw, 48px)", fontWeight: 400, margin: "0 0 12px", color: "#fbf9f5", lineHeight: 1.08 }}>For today’s modern baby.</h1>
                <p>Located inside the Paseo Colorado Mall in Pasadena, CA—specializing in curated baby gear, eco-friendly toys, and organic essentials.</p>
              </div>
            </div>
          </article>
          <div className="store-feature-figma" style={{ margin: 0 }}>
            <img src={photos.family} alt="Buttercup Baby Store Pasadena Specialty" />
            <div className="store-feature-figma__body">
              <p className="eyebrow">Our Specialty</p>
              <h2>Thoughtfully curated for every stage.</h2>
              <p>Buttercup Baby Store specializes in baby gear, strollers, baby carriers, potty and bath supplies, high chairs, and car seats from the industry’s most trusted brands.</p>
              <p>Alongside essential gear, we carry environmentally friendly baby toys, organic body care products, feeding products, children’s books, backpacks, and hair accessories—selected with care for modern families.</p>
            </div>
          </div>
          <div className="campaign-dual-grid">
            <article className="campaign-card campaign-card--dual">
              <img className="campaign-card__img campaign-card__img--nursery" src="/assets/campaign-nursery.jpg" alt="Nursery & Organic Care" />
              <div className="campaign-card__scrim campaign-card__scrim--bottom">
                <p className="campaign-card__eyebrow">Nursery &amp; Organic Care</p>
                <h2>Safe, eco-friendly essentials.</h2>
              </div>
            </article>
            <article className="campaign-card campaign-card--dual">
              <img className="campaign-card__img campaign-card__img--carseat" src="/assets/campaign-carseat.jpg" alt="Car Seats & Strollers" />
              <div className="campaign-card__scrim campaign-card__scrim--bottom">
                <p className="campaign-card__eyebrow">Car Seats &amp; Strollers</p>
                <h2>Hands-on demos in Pasadena.</h2>
              </div>
            </article>
          </div>
          <div className="subpage-grid-3">
            <div className="subpage-card">
              <p className="eyebrow">Location</p>
              <h3 style={{ fontFamily: "var(--serif)", fontSize: 22 }}>Paseo Colorado Mall</h3>
              <p style={{ color: "var(--muted)", fontSize: 14, marginBottom: 10 }}>300 E. Colorado Blvd, Suite 157, Pasadena, CA 91101</p>
              <a className="text-link" href="https://www.google.com/maps/search/?api=1&query=Buttercup+Baby+Store+300+E+Colorado+Blvd+Suite+157+Pasadena+CA+91101" target="_blank" rel="noreferrer">Open in Google Maps ↗</a>
            </div>
            <div className="subpage-card"><p className="eyebrow">Store Hours</p><h3 style={{ fontFamily: "var(--serif)", fontSize: 22 }}>Mon–Sat 10 AM – 9 PM</h3><p style={{ color: "var(--muted)", fontSize: 14 }}>Sunday: 11:00 AM – 6:00 PM (PST)</p></div>
            <div className="subpage-card"><p className="eyebrow">Contact Us</p><h3 style={{ fontFamily: "var(--serif)", fontSize: 22 }}>(626) 796-0066</h3><p style={{ color: "var(--muted)", fontSize: 14 }}>info@buttercupbabystore.com</p></div>
          </div>
        </main>
      ) : page === "brand-list" ? (
        <main className="page-width subpage-wrap">
          <div style={{ fontSize: 12, color: "var(--muted)" }}><a href="#home">Home</a> / Brand List</div>
          <article className="campaign-card" style={{ minHeight: 320 }}>
            <img className="campaign-card__img campaign-card__img--nursery" src="/assets/campaign-nursery.jpg" alt="Shop by Brand" />
            <div className="campaign-card__scrim campaign-card__scrim--left">
              <div className="campaign-card__copy">
                <p className="campaign-card__eyebrow">Authorized Retailer · Brand Directory</p>
                <h1 style={{ fontFamily: "var(--serif)", fontSize: "clamp(32px, 3.6vw, 48px)", fontWeight: 400, margin: "0 0 12px", color: "#fbf9f5", lineHeight: 1.08 }}>Shop by Brand</h1>
                <p>Discover our complete roster of strollers, car seats, nursery furniture, plush toys, and organic care available online and in Pasadena.</p>
              </div>
            </div>
          </article>
          <div className="campaign-dual-grid">
            <article className="campaign-card campaign-card--dual" style={{ minHeight: 300 }}>
              <img className="campaign-card__img campaign-card__img--uppababy" src="/assets/campaign-uppababy.jpg" alt="UPPAbaby" />
              <div className="campaign-card__scrim campaign-card__scrim--bottom">
                <p className="campaign-card__eyebrow">Featured Brand · Strollers &amp; Car Seats</p>
                <h2>UPPAbaby</h2>
                <a className="button button-secondary" href="#uppababy-select-your-style" style={{ background: "#fbf9f5", color: "#2e2428", minHeight: 38, padding: "7px 14px", fontSize: 12 }}>Shop UPPAbaby</a>
              </div>
            </article>
            <article className="campaign-card campaign-card--dual" style={{ minHeight: 300 }}>
              <img className="campaign-card__img campaign-card__img--nuna" src="/assets/campaign-nuna.jpg" alt="Nuna" />
              <div className="campaign-card__scrim campaign-card__scrim--bottom">
                <p className="campaign-card__eyebrow">Featured Brand · Travel Systems</p>
                <h2>Nuna</h2>
                <button
                  type="button"
                  className="button button-secondary"
                  style={{ background: "#fbf9f5", color: "#2e2428", minHeight: 38, padding: "7px 14px", fontSize: 12 }}
                  onClick={() => openCatalogFiltered({ brand: "Nuna" })}
                >
                  Shop Nuna
                </button>
              </div>
            </article>
          </div>
          <h2 style={{ fontFamily: "var(--serif)", fontSize: 30, fontWeight: 400, margin: "8px 0 0" }}>Recognize Your Favorite Brands</h2>
          <div className="subpage-grid-4">
            {[
              { id: "uppababy", name: "UPPAbaby", cat: "Strollers & Car Seats" },
              { id: "nuna", name: "Nuna", cat: "Travel Systems & Car Seats" },
              { id: "cybex", name: "Cybex", cat: "Swivel Car Seats & Strollers" },
              { id: "doona", name: "Doona", cat: "Car Seat Strollers" },
              { id: "bugaboo", name: "Bugaboo", cat: "Modular Strollers" },
              { id: "stokke", name: "Stokke", cat: "High Chairs & Nursery" },
              { id: "maxi-cosi", name: "Maxi-Cosi", cat: "Convertible Car Seats" },
              { id: "bob-gear", name: "BOB Gear", cat: "Jogging & All-Terrain" },
            ].map((b) => (
              <a
                className="subpage-card"
                href="#catalog"
                key={b.id}
                onClick={(e) => {
                  e.preventDefault();
                  openCatalogFiltered({ brand: b.name === "BOB Gear" ? null : b.name });
                }}
                style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}
              >
                <span className={`brand-logo brand-logo-${b.id}`} role="img" aria-label={b.name} />
                <span style={{ fontSize: 12, color: "var(--muted)" }}>{b.cat}</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: "var(--plum)" }}>Shop {b.name} →</span>
              </a>
            ))}
          </div>
          <div className="subpage-card" style={{ background: "var(--cream)", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
            <div>
              <p className="eyebrow" style={{ marginBottom: 4 }}>And Many More In Store</p>
              <h3 style={{ fontFamily: "var(--serif)", fontSize: 22, fontWeight: 400, margin: 0 }}>Looking for another favorite brand? Explore our full curated collection online or in Pasadena.</h3>
            </div>
            <a className="button button-primary" href="#catalog">Explore All Products</a>
          </div>
        </main>
      ) : page === "baby-registry" ? (
        (() => {
          const allRegistries = [
            { names: "Sarah & Daniel Miller", due: "Due June 18, 2026", loc: "Pasadena, CA · 24 items" },
            { names: "Emily & Lucas Chen", due: "Due August 4, 2026", loc: "Pasadena, CA · 18 items" },
            { names: "Hannah & Noah Patel", due: "Due September 12, 2026", loc: "Los Angeles, CA · 31 items" },
          ];
          const qFirst = regFirst.trim().toLowerCase();
          const qLast = regLast.trim().toLowerCase();
          const matchingRegistries = allRegistries.filter((r) => {
            const hay = r.names.toLowerCase();
            return (!qFirst || hay.includes(qFirst)) && (!qLast || hay.includes(qLast));
          });
          return (
            <main className="page-width subpage-wrap">
              <div style={{ fontSize: 12, color: "var(--muted)" }}><a href="#home">Home</a> / Baby Registry / Find a Registry</div>
              <div className="subpage-hero" style={{ background: "#ead8a6", borderColor: "#dfd0a2" }}>
                <p className="eyebrow">Buttercup Baby Registry</p>
                <h1>Find a Registry</h1>
                <p style={{ marginBottom: 18 }}>Search by registrant name to celebrate with family and friends.</p>
                <form onSubmit={(e) => e.preventDefault()} style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  <input
                    placeholder="First name"
                    value={regFirst}
                    onChange={(e) => setRegFirst(e.target.value)}
                    aria-label="Registrant first name"
                    style={{ padding: "12px 16px", borderRadius: 8, border: "1px solid var(--line)", background: "#fbf9f5", flex: 1, minWidth: 180 }}
                  />
                  <input
                    placeholder="Last name"
                    value={regLast}
                    onChange={(e) => setRegLast(e.target.value)}
                    aria-label="Registrant last name"
                    style={{ padding: "12px 16px", borderRadius: 8, border: "1px solid var(--line)", background: "#fbf9f5", flex: 1, minWidth: 180 }}
                  />
                  <button type="submit" className="button button-primary">Find Registry</button>
                </form>
                <p style={{ fontSize: 12, fontWeight: 600, marginTop: 14, marginBottom: 0 }}>
                  Creating or managing your own registry? Continue in Gift Registry (/apps/giftregistry) →
                </p>
              </div>
              <h2 style={{ fontFamily: "var(--serif)", fontSize: 26, fontWeight: 400, margin: 0 }}>Matching Registries ({matchingRegistries.length})</h2>
              {matchingRegistries.length === 0 ? (
                <div className="subpage-card" style={{ textAlign: "center", padding: "36px 24px", display: "grid", gap: 10, justifyItems: "center" }}>
                  <p style={{ margin: 0, color: "var(--muted)" }}>No registries found for that name.</p>
                  <button type="button" className="button button-secondary" onClick={() => { setRegFirst(""); setRegLast(""); }}>
                    Show all registries
                  </button>
                </div>
              ) : (
                <div className="subpage-grid-3">
                  {matchingRegistries.map((r) => (
                    <div className="subpage-card" style={{ background: "var(--cream)", display: "grid", gap: 6 }} key={r.names}>
                      <p className="eyebrow" style={{ margin: 0 }}>Baby Registry</p>
                      <h3 style={{ fontFamily: "var(--serif)", fontSize: 22, fontWeight: 400, margin: 0 }}>{r.names}</h3>
                      <strong style={{ fontSize: 13 }}>{r.due}</strong>
                      <span style={{ fontSize: 13, color: "var(--muted)" }}>{r.loc}</span>
                      <a className="button button-secondary" href="#catalog" style={{ justifySelf: "start", marginTop: 6, minHeight: 36, padding: "6px 14px", fontSize: 12, background: "#fbf9f5" }}>View Registry</a>
                    </div>
                  ))}
                </div>
              )}
            </main>
          );
        })()
      ) : (
      <main>
        {/* 1:1 Figma Bento Hero */}
        <section className="hero-bento page-width">
          <div className="hero-bento__left">
            <article className="hero-mini">
              <img src={photos.stroller} alt="Ready, set, stroll." />
              <div className="hero-mini__scrim">
                <p className="eyebrow">Out &amp; about</p>
                <h2>Ready, set, stroll.</h2>
                <a className="button button-secondary" href="#catalog" style={{ background: "#fbf9f5", color: "#2e2428", minHeight: 38, padding: "7px 14px", fontSize: 12 }}>Shop strollers</a>
              </div>
            </article>
            <article className="hero-mini">
              <img src={photos.apparel} alt="Soft layers, happy days." />
              <div className="hero-mini__scrim">
                <p className="eyebrow">Everyday comfort</p>
                <h2>Soft layers, happy days.</h2>
                <a className="button button-secondary" href="#catalog" style={{ background: "#fbf9f5", color: "#2e2428", minHeight: 38, padding: "7px 14px", fontSize: 12 }}>Shop clothing</a>
              </div>
            </article>
          </div>
          <div className="hero-bento__right">
            <article className="hero-main-card">
              <img src={photos.hero} alt="Mother spending a quiet moment with her baby" />
              <div className="hero-main-card__scrim">
                <p className="eyebrow">Buttercup Baby Co.</p>
                <h1>Safe, thoughtful gear for every milestone.</h1>
                <p>Authorized Pasadena retailer for UPPAbaby, Nuna &amp; Cybex—backed by hands-on demos and local car seat guidance.</p>
                <div className="button-row">
                  <a className="button button-secondary" href="#products" style={{ background: "#fbf9f5", color: "#2e2428" }}>Explore Best Sellers</a>
                  <a className="button" href="#categories" style={{ background: "transparent", borderColor: "rgba(251,249,245,.6)", color: "#fbf9f5" }}>Explore categories</a>
                </div>
              </div>
            </article>
            <div className="hero-registry-bar">
              <div>
                <h3>Little wishes, lovingly chosen.</h3>
                <p>A baby registry made with care, built for you.</p>
              </div>
              <a className="button button-primary" href="#baby-registry">Start a registry</a>
            </div>
          </div>
        </section>

        {/* 1:1 Figma Shop by Category with Hover Center Scale + Darken */}
        <section className="category-section page-width" id="categories">
          <SectionHeader title="Shop by category" />
          <div className="category-grid">
            {categories.map((category) => (
              <a className="category-card-figma" href="#catalog" key={category.name}>
                <img src={category.image} alt={category.name} />
                <div className="category-card-figma__scrim" />
                <span className="category-card-figma__label">{category.name}</span>
              </a>
            ))}
          </div>
        </section>

        <section className="campaign-section page-width">
          <article className="campaign-card">
            <img className="campaign-card__img campaign-card__img--uppababy" src="/assets/campaign-uppababy.jpg" alt="UPPAbaby Vista V3" />
            <div className="campaign-card__scrim campaign-card__scrim--left">
              <div className="campaign-card__copy">
                <p className="campaign-card__eyebrow">UPPAbaby Spotlight</p>
                <h2>Effortless Strolling. Built to Grow.</h2>
                <p>All-weather comfort, one-step fold, and room for up to three—test drive in our Pasadena showroom.</p>
                <a className="button button-secondary" href="#product" style={{ background: "#fbf9f5", color: "#2e2428" }}>Find Your Stroller</a>
              </div>
            </div>
          </article>
        </section>

        <section className="product-section" id="products">
          <div className="page-width">
            <SectionHeader title="Best sellers" action="View all" />
            <div className="product-grid">
              {products.map((product) => <ProductCard product={product} key={product.name} />)}
            </div>
          </div>
        </section>

        <section className="campaign-section page-width">
          <article className="campaign-card">
            <img className="campaign-card__img campaign-card__img--nuna" src="/assets/campaign-nuna.jpg" alt="Nuna Travel Systems" />
            <div className="campaign-card__scrim campaign-card__scrim--left">
              <div className="campaign-card__copy">
                <p className="campaign-card__eyebrow">Nuna Travel Systems</p>
                <h2>Seamless Travel. Flame-Retardant Free.</h2>
                <p>GREENGUARD Gold certified PIPA Aire RX &amp; TRIV next—lightweight protection from car to sidewalk.</p>
                <a className="button button-secondary" href="#product" style={{ background: "#fbf9f5", color: "#2e2428" }}>Explore Nuna Gear</a>
              </div>
            </div>
          </article>
        </section>

        <section className="promo-grid-figma page-width desktop-only">
          <article className="promo-card-figma">
            <img className="promo-card-figma__img" src={photos.essentials} alt="Everyday baby travel essentials" />
            <div className="promo-card-figma__body">
              <p className="eyebrow">Strollers and travel</p>
              <h2>Gear for getting around</h2>
              <a className="button button-secondary" href="#catalog" style={{ background: "#fbf9f5", minHeight: 40, padding: "8px 16px", fontSize: 13 }}>Shop travel gear</a>
            </div>
          </article>
          <article className="promo-card-figma promo-card-figma--warm">
            <img className="promo-card-figma__img" src={photos.nursery} alt="Calm and modern nursery" />
            <div className="promo-card-figma__body">
              <p className="eyebrow">Furniture and sleep</p>
              <h2>Build the nursery</h2>
              <a className="button button-secondary" href="#catalog" style={{ background: "#fbf9f5", minHeight: 40, padding: "8px 16px", fontSize: 13 }}>Shop nursery</a>
            </div>
          </article>
        </section>

        <section className="brands page-width desktop-only">
          <SectionHeader title="Brands" action="View all brands" />
          <div className="brand-marquee">
            <div className="brand-track">
              {[0, 1].map((group) => (
                <div className="brand-group" key={group} aria-hidden={group === 1}>
                  {brands.map((brand) => (
                    <a
                      className="brand-item"
                      href={brand.href}
                      key={`${group}-${brand.id}`}
                      aria-label={group === 0 ? `Shop ${brand.name}` : undefined}
                      tabIndex={group === 1 ? -1 : undefined}
                    >
                      <span
                        className={`brand-logo brand-logo-${brand.id}`}
                        role="img"
                        aria-label={brand.name}
                      />
                    </a>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="page-width mobile-only-section" id="store-mobile">
          <div className="store-feature-figma">
            <img src={photos.family} alt="Parent and child enjoying a warm moment together" />
            <div className="store-feature-figma__body">
              <p className="eyebrow">Pasadena, CA</p>
              <h2>See it in person.</h2>
              <p>Visit our Pasadena showroom at Paseo Colorado for stroller demos and car seat fittings.</p>
              <div className="button-row">
                <a className="button button-primary" href="#about-us">Visit our store</a>
              </div>
            </div>
          </div>
        </section>

        <section className="campaign-section page-width">
          <div className="campaign-dual-grid">
            <article className="campaign-card campaign-card--dual">
              <img className="campaign-card__img campaign-card__img--nursery" src="/assets/campaign-nursery.jpg" alt="The Nursery Edit" />
              <div className="campaign-card__scrim campaign-card__scrim--bottom">
                <p className="campaign-card__eyebrow">The Nursery Edit</p>
                <h2>Non-Toxic Nursery Built to Grow.</h2>
                <a className="button button-secondary" href="#product" style={{ background: "#fbf9f5", color: "#2e2428" }}>Shop Safe Nursery</a>
              </div>
            </article>
            <article className="campaign-card campaign-card--dual desktop-only">
              <img className="campaign-card__img campaign-card__img--carseat" src="/assets/campaign-carseat.jpg" alt="Car Seat Safety" />
              <div className="campaign-card__scrim campaign-card__scrim--bottom">
                <p className="campaign-card__eyebrow">Car Seat Safety</p>
                <h2>Effortless 360° Loading. Uncompromising Safety.</h2>
                <a className="button button-secondary" href="#product" style={{ background: "#fbf9f5", color: "#2e2428" }}>Shop Certified Car Seats</a>
              </div>
            </article>
          </div>
        </section>

        <section className="more-love-section desktop-only">
          <div className="page-width">
            <SectionHeader title="More to love" action="Shop all" />
            <div className="more-love-grid">
              {[
                { brand: "CYBEX", title: "Aton G Swivel SensorSafe Car Seat", price: "$449.95", img: "/assets/campaign-carseat.jpg" },
                { brand: "STOKKE", title: "Tripp Trapp High Chair", price: "$399.00", img: photos.essentials },
                { brand: "VEER", title: "All-Terrain Cruiser Wagon", price: "$699.00", img: "/assets/campaign-nuna.jpg" },
              ].map((item) => (
                <article className="more-love-card" key={item.title}>
                  <div className="more-love-card__media">
                    <img src={item.img} alt={item.title} />
                  </div>
                  <div className="more-love-card__body">
                    <p className="product-brand" style={{ margin: 0 }}>{item.brand}</p>
                    <h3>{item.title}</h3>
                    <div className="more-love-card__foot">
                      <strong>{item.price}</strong>
                      <a className="button button-primary" href="#product" style={{ minHeight: 38, padding: "8px 16px", fontSize: 12 }}>Shop now</a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="page-width desktop-only" id="store">
          <div className="store-feature-figma">
            <img src={photos.family} alt="Parent and child enjoying a warm moment together" />
            <div className="store-feature-figma__body">
              <p className="eyebrow">Pasadena, CA</p>
              <h2>See it in person.</h2>
              <p>Visit our Pasadena showroom at Paseo Colorado (300 E. Colorado Blvd) for stroller demos and car seat guidance.</p>
              <div className="button-row">
                <a className="button button-primary" href="#about-us">Visit our store</a>
                <a className="text-link" href="#about-us">Our story <Icon name="arrow" size={16} /></a>
              </div>
            </div>
          </div>
        </section>

        <section className="newsletter-figma-wrap page-width">
          <div className="newsletter-figma-card">
            <div>
              <p className="eyebrow" style={{ color: "var(--plum)" }}>Email updates</p>
              <h2>New products and store news.</h2>
              <p>Occasional updates about new arrivals, events, and promotions.</p>
            </div>
            {subscribed ? (
              <p className="success-message">Subscription confirmed.</p>
            ) : (
              <form onSubmit={subscribe}>
                <label htmlFor="email" style={{ fontSize: 12, fontWeight: 700, color: "var(--plum-dark)" }}>Email address</label>
                <div className="newsletter-figma-form">
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="info@buttercupbabystore.com"
                  />
                  <button className="button button-primary" type="submit">Join our list <Icon name="arrow" size={16} /></button>
                </div>
                <small style={{ display: "block", marginTop: 6, fontSize: 11, color: "var(--plum-dark)" }}>By subscribing, you agree to receive marketing emails. Unsubscribe anytime.</small>
              </form>
            )}
          </div>
        </section>
      </main>
      )}

      <footer className="figma-footer">
        <div className="page-width figma-footer__main figma-footer__main--rich">
          {/* Col 1: Logo, Tagline & Follow Us */}
          <div className="figma-footer__brandcol">
            <Logo light />
            <p className="figma-footer__subcopy" style={{ marginTop: 14 }}>
              Pasadena’s curated destination for safe strollers, car seats, nursery furniture, and everyday baby essentials.
            </p>
            <p className="figma-footer__followtitle" style={{ marginTop: 22 }}>Follow Us</p>
            <div className="figma-footer__socials">
              {(["facebook", "instagram", "pinterest"] as IconName[]).map((ic) => (
                <a key={ic} href={`#${ic}`} aria-label={ic}>
                  <Icon name={ic} size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Explore (Only pages that exist in the website) */}
          <div className="figma-footer__col">
            <h3>Explore</h3>
            <a href="#home">Home</a>
            <a href="#catalog">Catalog</a>
            <a href="#blog">Blog</a>
            <a href="#about-us">About Us</a>
            <a href="#brand-list">Brand List</a>
            <a href="#baby-registry">Baby Registry</a>
            <a href="#uppababy-select-your-style">UPPAbaby Style</a>
          </div>

          {/* Col 3: Categories */}
          <div className="figma-footer__col">
            <h3>Categories</h3>
            <a href="#catalog">Car Seats</a>
            <a href="#catalog">Strollers</a>
            <a href="#catalog">Gear</a>
            <a href="#catalog">Feeding</a>
            <a href="#catalog">Bath &amp; Potty</a>
            <a href="#catalog">Toys</a>
            <a href="#catalog">Clothing</a>
            <a href="#catalog">Shoes</a>
          </div>

          {/* Col 4: Top Brands */}
          <div className="figma-footer__col">
            <h3>Top Brands</h3>
            <a href="#uppababy-select-your-style">UPPAbaby</a>
            <a href="#brand-list">Nuna</a>
            <a href="#brand-list">Cybex</a>
            <a href="#brand-list">Doona</a>
            <a href="#brand-list">Bugaboo</a>
            <a href="#brand-list">Stokke</a>
            <a href="#brand-list">Maxi-Cosi</a>
            <a href="#brand-list">Veer</a>
          </div>

          {/* Col 5: Our Store + Live Pasadena Google Map */}
          <div className="figma-footer__storecol">
            <h3>Our Store</h3>
            <p className="figma-footer__storename">Buttercup Baby Store — Pasadena</p>
            <p className="figma-footer__storeaddr">300 E. Colorado Blvd, Suite 157, Pasadena, CA 91101</p>
            <p className="figma-footer__storeaddr">Mon–Sat 10–9 · Sun 11–6</p>
            <a className="figma-footer__phone" href="tel:+16267960066">(626) 796-0066</a>

            <div className="figma-footer__mapwrap">
              <iframe
                title="Buttercup Baby Store Pasadena Map"
                src="https://maps.google.com/maps?q=300+E+Colorado+Blvd+Suite+157+Pasadena+CA+91101&t=&z=15&ie=UTF8&iwloc=&output=embed"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a
                className="figma-footer__mapbtn"
                href="https://www.google.com/maps/search/?api=1&query=Buttercup+Baby+Store+300+E+Colorado+Blvd+Suite+157+Pasadena+CA+91101"
                target="_blank"
                rel="noreferrer"
              >
                Open Maps ↗
              </a>
            </div>
          </div>
        </div>

        <div className="page-width figma-footer__bottom">
          <span>© 2026 Buttercup Baby Store · Pasadena, CA</span>
          <span>USD $</span>
        </div>
      </footer>

      {/* Floating Rewards & Discount Toggles */}
      <button
        type="button"
        className="floating-pill floating-pill--discount"
        aria-label="Get 10% Off"
        onClick={() => setActiveWidget(activeWidget === "discount" ? null : "discount")}
      >
        <Icon name="tag" size={14} />
        <span>Get 10% Off</span>
      </button>
      <button
        type="button"
        className="floating-pill floating-pill--rewards"
        aria-label="Buttercup Rewards"
        onClick={() => setActiveWidget(activeWidget === "rewards" ? null : "rewards")}
      >
        <span style={{ color: "#ead8a6", display: "inline-flex" }}><Icon name="gift" size={17} /></span>
        <span className="floating-pill__label">Rewards</span>
      </button>

      {activeWidget === "discount" && (
        <div className="floating-popover floating-popover--left" role="dialog" aria-label="Welcome Offer">
          <div className="floating-popover__head floating-popover__head--butter">
            <div className="floating-popover__top">
              <span>Welcome Offer</span>
              <button type="button" onClick={() => setActiveWidget(null)} aria-label="Close">✕</button>
            </div>
            <h3>Unlock 10% off your first order.</h3>
            <p>Sign up for Buttercup Baby Store updates, Pasadena events, and exclusive member offers.</p>
          </div>
          <div className="floating-popover__body">
            <input type="email" placeholder="Enter your email address" />
            <button type="button" className="button button-primary" onClick={() => setActiveWidget(null)}>Claim 10% Off →</button>
            <small style={{ color: "var(--muted)" }}>Select brand exclusions apply. Valid on first online order.</small>
          </div>
        </div>
      )}

      {activeWidget === "rewards" && (
        <div className="floating-popover floating-popover--right" role="dialog" aria-label="Buttercup Rewards">
          <div className="floating-popover__head floating-popover__head--plum">
            <div className="floating-popover__top">
              <span style={{ color: "#ead8a6" }}>Buttercup Rewards</span>
              <button type="button" onClick={() => setActiveWidget(null)} aria-label="Close" style={{ color: "#fbf9f5" }}>✕</button>
            </div>
            <h3>Welcome to Rewards</h3>
            <p>Earn points on every purchase and redeem for store credit online or in Pasadena.</p>
          </div>
          <div className="floating-popover__body">
            <button type="button" className="button button-primary" onClick={() => setActiveWidget(null)}>Join now</button>
            <small style={{ textAlign: "center", color: "var(--plum)" }}>Ways to earn: 1 point per $1 spent · Redeem $10, $25, $50</small>
          </div>
        </div>
      )}

      {/* Slide-Over Cart Drawer */}
      {cartOpen && (
        <div className="cart-backdrop" onClick={() => setCartOpen(false)}>
          <aside className="cart-drawer" onClick={(e) => e.stopPropagation()} aria-label="Shopping Bag">
            <div className="cart-drawer__head">
              <h2>Your Bag ({cartQty1 + cartQty2})</h2>
              <button type="button" onClick={() => setCartOpen(false)} aria-label="Close cart" style={{ background: "transparent", border: 0, fontSize: 18, cursor: "pointer" }}>✕</button>
            </div>
            <div className="cart-drawer__ship">
              ✓ You unlocked complimentary shipping (orders $75+)
              <div className="cart-drawer__bar" />
            </div>
            <div className="cart-drawer__items">
              <div className="cart-item">
                <img src="/assets/campaign-carseat.jpg" alt="Cybex Aton G Swivel" />
                <div className="cart-item__info">
                  <div className="cart-item__brand">CYBEX</div>
                  <div className="cart-item__title">Cybex Aton G Swivel Infant Car Seat</div>
                  <div style={{ fontSize: 11, color: "var(--muted)" }}>Moon Black</div>
                  <div className="cart-item__row">
                    <div className="cart-qty">
                      <button type="button" onClick={() => setCartQty1(Math.max(1, cartQty1 - 1))}>−</button>
                      <span>{cartQty1}</span>
                      <button type="button" onClick={() => setCartQty1(cartQty1 + 1)}>+</button>
                    </div>
                    <strong>${(449.95 * cartQty1).toFixed(2)}</strong>
                  </div>
                </div>
              </div>
              <div className="cart-item">
                <img src="/assets/campaign-uppababy.jpg" alt="Vista V3 Stroller" />
                <div className="cart-item__info">
                  <div className="cart-item__brand">UPPABABY</div>
                  <div className="cart-item__title">Vista V3 Stroller</div>
                  <div style={{ fontSize: 11, color: "var(--muted)" }}>Jake (Charcoal)</div>
                  <div className="cart-item__row">
                    <div className="cart-qty">
                      <button type="button" onClick={() => setCartQty2(Math.max(1, cartQty2 - 1))}>−</button>
                      <span>{cartQty2}</span>
                      <button type="button" onClick={() => setCartQty2(cartQty2 + 1)}>+</button>
                    </div>
                    <strong>${(999.99 * cartQty2).toFixed(2)}</strong>
                  </div>
                </div>
              </div>
              <div className="cart-pickup">
                <strong>Free Pasadena Store Pickup Available</strong>
                <div style={{ color: "var(--muted)", marginTop: 2 }}>300 E. Colorado Blvd · Ready in 2–4 hours</div>
              </div>
            </div>
            <div className="cart-drawer__foot">
              <div className="cart-subtotal">
                <span>Estimated Subtotal</span>
                <strong>${(449.95 * cartQty1 + 999.99 * cartQty2).toFixed(2)} USD</strong>
              </div>
              <small style={{ color: "var(--muted)" }}>Taxes and shipping calculated at Shopify Checkout.</small>
              <button type="button" className="button button-primary" style={{ width: "100%" }} onClick={() => setCartOpen(false)}>
                Proceed to Checkout →
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

export default App;
