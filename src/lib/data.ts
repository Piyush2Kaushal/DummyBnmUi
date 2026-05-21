// ── MobileSentrix catalog data ──────────────────────────────────────────────

export type Category = {
  slug: string;
  name: string;
  tagline: string;
  icon: string;
  image: string;
  productCount: number;
  accent: string;
  bgAccent: string;
  badge?: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  compareAt?: number;
  rating: number;
  reviews: number;
  inStock: boolean;
  stockCount: number;
  badge?: "New" | "Sale" | "Best Seller" | "Pro";
  shortDescription: string;
  description: string;
  specs: { label: string; value: string }[];
  features: string[];
  image: string;
  gradient: string;
  compatibility: string[];
};

export type FAQ = { q: string; a: string };

const img = (kw: string, lock: number, w = 600, h = 600) =>
  `https://images.unsplash.com/photo-${lock}?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=${w}&h=${h}`;

const unsplashIds: Record<string, string[]> = {
  "iphone-parts": [
    "1510557880182-3d4d3cba35a5",
    "1591337676887-a217a6970a8a",
    "1601972599720-36538648af55",
    "1603252109360-909baaf261ae",
  ],
  "samsung-parts": [
    "1611396000732-f8c9a933424f",
    "1610792516307-ea5e2c77a4b5",
    "1592899677977-9c10002761d5",
    "1575695342520-69c4d4a3e5d5",
  ],
  "google-parts": [
    "1598300042247-d088f8ab3a91",
    "1565089976545-0c3f0a88b93a",
    "1580910051072-0e9f0b7e5c65",
    "1574631220742-b73acd24e64f",
  ],
  "ipad-parts": [
    "1544244015-0df4cec337bf",
    "1531297484001-80022131f5a1",
    "1585771724684-38269d6639fd",
    "1561154464-3a8bdcb65024",
  ],
  "macbook-parts": [
    "1517336714731-489689fd1ca8",
    "1541807084-5c52b6b3adef",
    "1496181133206-80ce9b88a853",
    "1593642632559-0c6d3fc62b89",
  ],
  "tools": [
    "1556742419-3d4480213f85",
    "1572721546624-05bf65ad7679",
    "1504148455328-c376907d081c",
    "1581092921461-7031e3a75e09",
  ],
  "accessories": [
    "1572721546624-05bf65ad7679",
    "1491553895911-0055eca6402d",
    "1583394293612-eb09a817c52b",
    "1585771724684-38269d6639fd",
  ],
  "soldering": [
    "1504222490345-c640b4329c76",
    "1607013251379-e6eecfffe234",
    "1581092921461-7031e3a75e09",
    "1517336714731-489689fd1ca8",
  ],
  "boards-ic": [
    "1518770660439-4636190af475",
    "1531492894225-55ec54b7ede7",
    "1517077304055-6e89abbf09b0",
    "1560732488-6b0df240254a",
  ],
  "refurb": [
    "1601972599720-36538648af55",
    "1610792516307-ea5e2c77a4b5",
    "1598300042247-d088f8ab3a91",
    "1544244015-0df4cec337bf",
  ],
};

const gradients = [
  "from-blue-50 via-white to-indigo-50",
  "from-violet-50 via-white to-purple-50",
  "from-emerald-50 via-white to-teal-50",
  "from-amber-50 via-white to-orange-50",
  "from-rose-50 via-white to-pink-50",
  "from-sky-50 via-white to-cyan-50",
  "from-slate-50 via-white to-zinc-50",
  "from-lime-50 via-white to-green-50",
];

export const categories: Category[] = [
  {
    slug: "iphone-parts",
    name: "iPhone Parts",
    tagline: "OEM-grade screens, batteries & flex cables",
    icon: "📱",
    image: `https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800`,
    productCount: 184,
    accent: "from-blue-500 to-indigo-600",
    bgAccent: "bg-blue-50",
    badge: "Most Popular",
  },
  {
    slug: "samsung-parts",
    name: "Samsung Parts",
    tagline: "Galaxy S, Note, A & Z series components",
    icon: "📲",
    image: `https://images.unsplash.com/photo-1611396000732-f8c9a933424f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800`,
    productCount: 162,
    accent: "from-violet-500 to-purple-600",
    bgAccent: "bg-violet-50",
  },
  {
    slug: "google-parts",
    name: "Google Pixel Parts",
    tagline: "Pixel 6 → 9 Pro replacement kits",
    icon: "🔵",
    image: `https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800`,
    productCount: 74,
    accent: "from-cyan-500 to-blue-600",
    bgAccent: "bg-cyan-50",
  },
  {
    slug: "ipad-parts",
    name: "iPad & Tablet",
    tagline: "Digitizers, LCDs, batteries & frames",
    icon: "🟦",
    image: `https://images.unsplash.com/photo-1544244015-0df4cec337bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800`,
    productCount: 96,
    accent: "from-sky-500 to-cyan-600",
    bgAccent: "bg-sky-50",
  },
  {
    slug: "macbook-parts",
    name: "MacBook & Laptop",
    tagline: "Keyboards, batteries, trackpads & screens",
    icon: "💻",
    image: `https://images.unsplash.com/photo-1517336714731-489689fd1ca8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800`,
    productCount: 58,
    accent: "from-slate-500 to-zinc-600",
    bgAccent: "bg-slate-50",
  },
  {
    slug: "tools",
    name: "Repair Tools",
    tagline: "Precision tools loved by technicians",
    icon: "🛠️",
    image: `https://images.unsplash.com/photo-1556742419-3d4480213f85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800`,
    productCount: 142,
    accent: "from-emerald-500 to-teal-600",
    bgAccent: "bg-emerald-50",
    badge: "New Arrivals",
  },
  {
    slug: "accessories",
    name: "Accessories",
    tagline: "Cables, cases, chargers, audio",
    icon: "🎧",
    image: `https://images.unsplash.com/photo-1572721546624-05bf65ad7679?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800`,
    productCount: 218,
    accent: "from-orange-500 to-amber-600",
    bgAccent: "bg-orange-50",
  },
  {
    slug: "soldering",
    name: "Soldering & Microsoldering",
    tagline: "Stations, hot air, microscopes & flux",
    icon: "🔥",
    image: `https://images.unsplash.com/photo-1504222490345-c640b4329c76?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800`,
    productCount: 87,
    accent: "from-red-500 to-rose-600",
    bgAccent: "bg-red-50",
  },
  {
    slug: "boards-ic",
    name: "Logic Boards & ICs",
    tagline: "ICs, PMICs and donor boards",
    icon: "🔩",
    image: `https://images.unsplash.com/photo-1518770660439-4636190af475?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800`,
    productCount: 115,
    accent: "from-teal-500 to-green-600",
    bgAccent: "bg-teal-50",
  },
  {
    slug: "refurb",
    name: "Refurbished Devices",
    tagline: "Grade A pre-owned, fully tested",
    icon: "♻️",
    image: `https://images.unsplash.com/photo-1601972599720-36538648af55?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800`,
    productCount: 64,
    accent: "from-pink-500 to-rose-600",
    bgAccent: "bg-pink-50",
  },
];

function getImgUrl(categorySlug: string, idx: number): string {
  const ids = unsplashIds[categorySlug] ?? unsplashIds["tools"];
  const id = ids[idx % ids.length];
  return `https://images.unsplash.com/photo-${id}?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600`;
}

const seedNames: Record<string, string[]> = {
  "iphone-parts": [
    "iPhone 15 Pro Max OLED Assembly", "iPhone 15 Pro OLED Assembly", "iPhone 15 OLED Assembly",
    "iPhone 14 Pro Max Battery 4323mAh", "iPhone 14 Pro Battery 3200mAh", "iPhone 14 Plus Screen Assembly",
    "iPhone 13 Pro Max Charging Port", "iPhone 13 Mini Rear Camera Module", "iPhone 12 Pro Back Glass Panel",
    "iPhone 11 Pro Earpiece Speaker", "iPhone SE 2022 LCD Assembly", "iPhone XS Max Lightning Flex Cable",
    "iPhone 15 Face ID Sensor Flex", "iPhone 14 Vibration Motor", "iPhone 13 Front Camera Flex",
  ],
  "samsung-parts": [
    "Galaxy S24 Ultra AMOLED 6.8\"", "Galaxy S24+ Frame Assembly", "Galaxy S23 Battery EB-BS911",
    "Galaxy Z Flip 5 Hinge Kit", "Galaxy Z Fold 5 Inner Display", "Galaxy A54 Charging Port PCB",
    "Galaxy Note 20 Ultra Back Cover", "Galaxy S22 Camera Lens Set", "Galaxy A14 LCD Assembly",
    "Galaxy S21 FE Battery 4500mAh", "Galaxy Tab S8 Digitizer", "Galaxy A53 Rear Camera 64MP",
  ],
  "google-parts": [
    "Pixel 9 Pro OLED Display", "Pixel 8 Pro 5050mAh Battery", "Pixel 8 Rear Camera Module 50MP",
    "Pixel 7a Charging Port Flex", "Pixel 6 Pro Fingerprint Sensor", "Pixel Fold Inner Screen Assembly",
    "Pixel 7 Back Glass Panel", "Pixel 6a Battery G5NZ6", "Pixel 5 OLED & Touch Assembly",
  ],
  "ipad-parts": [
    "iPad Pro 12.9\" M2 Liquid Retina LCD", "iPad Air 5 Touch Digitizer", "iPad 10 Battery 7606mAh A2696",
    "iPad Mini 6 Charging Flex PCB", "iPad Pro 11\" Rear Camera 12MP", "iPad 9 LCD Display Assembly",
    "iPad Air 4 Back Glass Panel", "iPad Mini 5 Home Button Flex", "iPad Pro 2022 Smart Connector",
  ],
  "macbook-parts": [
    "MacBook Pro 14\" M3 Backlit Keyboard", "MacBook Air M2 7300mAh Battery", "MacBook Pro 16\" Force Touch Trackpad",
    "MacBook Air 13\" M1 Top Case", "MacBook Pro Retina 13\" Display", "MagSafe 3 DC-in Board",
    "MacBook Pro 14\" Fan Assembly", "MacBook Air M2 Hinge Kit", "MacBook Pro SSD Bracket Kit",
  ],
  "tools": [
    "iFixit Pro Tech Toolkit 64-bit", "Pentalobe P2 Precision Driver", "Anti-Static ESD Mat Large",
    "Professional Suction Cup Pro", "Spudger Set 6-piece Carbon", "Plastic Opening Picks 100-Pack",
    "Magnetic Project Mat A4", "Tri-point Y000 Screwdriver", "Heat Resistant Silicone Pad",
    "LCD Heating Pad 15W", "SIM Card Eject Tool 10-Pack", "Nylon Opening Tool Set",
  ],
  "accessories": [
    "USB-C to Lightning Braided 1m", "65W GaN III Travel Charger", "MagSafe Compatible Power Bank 10000mAh",
    "Premium Tempered Glass iPhone 15 Pro", "Wireless 15W Charging Pad", "USB-C Hub 8-in-1 4K",
    "Braided USB-C 2m Nylon Cable", "ANC Wireless Earbuds v2", "Phone Tripod with Bluetooth Remote",
    "LED Ring Light 10\" Dimmable", "Wireless Earphones Sport", "Car Mount MagSafe Compatible",
  ],
  "soldering": [
    "Hakko FX-951 Soldering Station", "Quick 861DW Hot Air Rework", "Amscope SM-4TZ Stereo Microscope",
    "Mechanic UV Flux 559 50g", "Leaded Solder Wire 60/40 250g", "BGA Reballing Stencil Kit iPhone",
    "Flux Cleaner IPA 99% 500ml", "PCB Holder Universal Clamp", "Thermal Paste High Performance 3g",
  ],
  "boards-ic": [
    "U2 Charging IC Tristar iPhone 11", "PMIC PM8150 Qualcomm", "NFC Coil iPhone 13 Pro",
    "Touch IC U2401 iPhone X", "Audio IC Cirrus Logic iPhone 12", "Wi-Fi Bluetooth Module BCM4389",
    "Power Management IC MT6765", "Camera ISP Coprocessor M12", "USB Power Delivery Controller",
  ],
  "refurb": [
    "iPhone 13 Pro Max 256GB Grade A", "Samsung Galaxy S23 Ultra 512GB A+", "iPhone 12 128GB Refurbished",
    "Google Pixel 7 Pro 256GB A Grade", "iPhone 14 Pro 256GB Grade A", "Samsung S22 Plus 128GB Refurb",
    "iPad Air 5 64GB WiFi Grade A", "MacBook Air M1 8GB 256GB A Grade",
  ],
};

function makeProduct(name: string, idx: number, categorySlug: string): Product {
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + "-" + idx;
  const price = Math.round((9 + ((idx * 37 + categorySlug.length * 3) % 380)) * 100) / 100 + 0.99;
  const hasSale = idx % 4 === 0;
  const rating = Math.round((3.8 + ((idx * 13) % 12) / 10) * 10) / 10;
  return {
    id: `${categorySlug}-${idx}`,
    slug,
    name,
    brand: name.split(" ")[0],
    category: categorySlug,
    price,
    compareAt: hasSale ? Math.round(price * 1.28 * 100) / 100 : undefined,
    rating,
    reviews: 12 + ((idx * 7) % 480),
    inStock: idx % 11 !== 0,
    stockCount: idx % 11 === 0 ? 0 : 6 + ((idx * 5) % 90),
    badge: hasSale ? "Sale" : idx % 7 === 0 ? "New" : idx % 9 === 0 ? "Best Seller" : idx % 13 === 0 ? "Pro" : undefined,
    shortDescription: "Premium OEM-grade replacement part — bench-tested and shipped in anti-static packaging.",
    description:
      "Engineered to meet or exceed OEM specifications. Every unit is bench-tested for touch response, colour uniformity, and electrical integrity before being individually sealed. Backed by our 12-month workmanship warranty and free UK returns.",
    specs: [
      { label: "Grade", value: idx % 2 ? "OEM Pulled" : "Aftermarket Premium" },
      { label: "Warranty", value: "12 months" },
      { label: "SKU", value: `MS-${categorySlug.toUpperCase().slice(0, 3)}-${1000 + idx}` },
      { label: "Ships from", value: "Manchester, UK" },
      { label: "Condition", value: "New" },
    ],
    features: [
      "True-tone calibrated where applicable",
      "Pre-installed adhesive & gaskets",
      "Anti-static shielded packaging",
      "Tested for dead pixels, touch & 3D-touch",
      "12-month workmanship warranty",
    ],
    image: getImgUrl(categorySlug, idx),
    gradient: gradients[idx % gradients.length],
    compatibility: ["iPhone 13", "iPhone 13 Pro", "iPhone 14"].slice(0, (idx % 3) + 1),
  };
}

// Build full products array
const allProducts: Product[] = [];
for (const [catSlug, names] of Object.entries(seedNames)) {
  names.forEach((name, i) => {
    allProducts.push(makeProduct(name, i, catSlug));
  });
}

export const products = allProducts;

export const featuredProducts = [
  ...allProducts.filter((p) => p.category === "iphone-parts").slice(0, 3),
  ...allProducts.filter((p) => p.category === "samsung-parts").slice(0, 2),
  ...allProducts.filter((p) => p.category === "tools").slice(0, 2),
  ...allProducts.filter((p) => p.category === "accessories").slice(0, 1),
];

export const dealsOfTheWeek = allProducts.filter((p) => p.compareAt).slice(0, 3);
export const newArrivals = allProducts.filter((p) => p.badge === "New").slice(0, 6);
export const bestSellers = allProducts.filter((p) => p.badge === "Best Seller").slice(0, 4);

export function getProduct(slug: string): Product | undefined {
  return allProducts.find((p) => p.slug === slug);
}

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getProductsByCategory(slug: string): Product[] {
  return allProducts.filter((p) => p.category === slug);
}

export const reviews = [
  {
    id: 1,
    name: "James Thornton",
    role: "Owner, FixItFast Leeds",
    initials: "JT",
    rating: 5,
    text: "MobileSentrix has completely transformed our supply chain. Parts arrive next day, quality is excellent, and the trade pricing beats every other supplier we've used.",
    accent: "bg-blue-100 text-blue-700",
  },
  {
    id: 2,
    name: "Priya Mehta",
    role: "Manager, PhonePros Birmingham",
    initials: "PM",
    rating: 5,
    text: "We've been ordering weekly for 3 years. The consistency in part quality and the dedicated account manager makes all the difference for our business.",
    accent: "bg-violet-100 text-violet-700",
  },
  {
    id: 3,
    name: "Connor O'Brien",
    role: "Technician, RepairHub Dublin",
    initials: "CO",
    rating: 5,
    text: "Brilliant selection, fast delivery to Ireland, and the 12-month guarantee gives us real confidence. Wouldn't use anyone else for our iPhone screens.",
    accent: "bg-emerald-100 text-emerald-700",
  },
];

export const faqs: FAQ[] = [
  {
    q: "What does OEM-grade mean?",
    a: "OEM-grade parts are manufactured using the same or equivalent materials, tolerances, and processes as the original equipment manufacturer. They pass the same quality tests and offer comparable performance to original parts.",
  },
  {
    q: "Do you offer trade or wholesale pricing?",
    a: "Yes — we offer four trade tiers (Starter, Silver, Gold, Platinum) based on monthly spend. Trade accounts get NET-30 invoicing, dedicated account managers, bulk discounts, and priority dispatch. Apply via the Trade Accounts page.",
  },
  {
    q: "How fast do you dispatch?",
    a: "Orders placed before 4:30pm on weekdays ship the same day via DPD Next Day or Royal Mail Tracked. Weekend orders ship Monday. Orders to Republic of Ireland and mainland Europe typically arrive in 2–4 working days.",
  },
  {
    q: "What is your returns policy?",
    a: "All parts carry a 12-month workmanship warranty. Faulty parts can be returned free of charge within 12 months. Unopened items can be returned within 30 days for a full refund.",
  },
  {
    q: "Can I return a part I've already fitted?",
    a: "Yes — if the part is faulty. We ask for a short video of the fault before approving the return. Correctly installed parts that prove faulty are replaced or refunded at our cost.",
  },
  {
    q: "Do you sell to the public?",
    a: "Yes, anyone can order from MobileSentrix. Trade accounts simply unlock better pricing, credit terms, and dedicated support. Retail customers get the same quality parts and warranties.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept Visa, Mastercard, American Express, Apple Pay, Google Pay, PayPal, and bank transfer. Trade accounts can apply for NET-30 invoicing.",
  },
  {
    q: "Are your images accurate to the parts received?",
    a: "We use studio product photography for every SKU. For parts with colour or grade variants, each variant has its own images so you know exactly what you're ordering.",
  },
];

export const dummyOrders = [
  { id: "MS-10421", date: "12 May 2026", status: "Delivered", total: 184.5, items: 3, tracking: "DPD: 1Z999AA101234567" },
  { id: "MS-10398", date: "28 Apr 2026", status: "Shipped", total: 89.2, items: 1, tracking: "DPD: 1Z999BB201234567" },
  { id: "MS-10376", date: "17 Apr 2026", status: "Delivered", total: 612.0, items: 8, tracking: "DPD: 1Z999CC301234567" },
  { id: "MS-10352", date: "30 Mar 2026", status: "Delivered", total: 256.4, items: 4, tracking: "RM: AB123456789CD" },
  { id: "MS-10318", date: "12 Mar 2026", status: "Refunded", total: 42.0, items: 1, tracking: "—" },
  { id: "MS-10299", date: "1 Mar 2026", status: "Delivered", total: 1023.6, items: 14, tracking: "DPD: 1Z999EE501234567" },
];
