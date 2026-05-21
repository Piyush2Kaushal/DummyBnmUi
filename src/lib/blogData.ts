// ── MobileSentrix Blog Data ────────────────────────────────────────────────

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: BlogCategory;
  author: BlogAuthor;
  date: string;
  readTime: number; // minutes
  image: string;
  tags: string[];
  featured?: boolean;
};

export type BlogCategory =
  | "Repair Guides"
  | "Industry News"
  | "Product Spotlight"
  | "Business Tips"
  | "Tech Insights";

export type BlogAuthor = {
  name: string;
  role: string;
  avatar: string;
};

const unsplash = (id: string, w = 800, h = 500) =>
  `https://images.unsplash.com/photo-${id}?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=${w}&h=${h}`;

const authors: Record<string, BlogAuthor> = {
  james: {
    name: "James Hartley",
    role: "Head of Technical",
    avatar: unsplash("1507003211169-0a1dd7228f2d", 80, 80),
  },
  priya: {
    name: "Priya Nair",
    role: "Business Development",
    avatar: unsplash("1494790108377-be9c29b29330", 80, 80),
  },
  tom: {
    name: "Tom Bridges",
    role: "Senior Repair Tech",
    avatar: unsplash("1519085360753-af0119f7cbe7", 80, 80),
  },
  sarah: {
    name: "Sarah Coleman",
    role: "Product Specialist",
    avatar: unsplash("1438761681033-6461ffad8d80", 80, 80),
  },
};

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    slug: "iphone-15-screen-replacement-complete-guide",
    title: "iPhone 15 Screen Replacement: The Complete Workshop Guide",
    excerpt:
      "A detailed, step-by-step guide to replacing an iPhone 15 OLED display — from the right tools to torque specs and adhesive resealing.",
    content: `
## Before You Begin

iPhone 15 uses Apple's latest OLED panel with a titanium frame. Before attempting a screen replacement, ensure you have the correct part — MS-IP15-OLED-A grade or above — and a reputable torque screwdriver set calibrated to 0.6 Nm.

## Tools Required

- Pentalobe P2 screwdriver
- Y000 tri-point screwdriver
- Suction handle or iSclack
- Plastic pry picks (nylon-tipped preferred)
- Heat mat or heat gun (70–80°C)
- Adhesive strips (pre-cut iPhone 15 kit)

## Step 1 — Loosen the Display Assembly

Power off the device completely. Remove the two pentalobe screws flanking the Lightning connector. Apply gentle heat to the display edges for 60–90 seconds to soften the adhesive. Insert a suction cup above the home button area and apply steady upward pressure while inserting a thin pick at the lower left corner.

## Step 2 — Disconnect the Battery

Before touching any display cables, disconnect the battery connector first. Use a Y000 driver to remove the bracket, then gently lever up the battery flex with a plastic spudger. This prevents short-circuit damage to the logic board.

## Step 3 — Remove the Display Cables

The iPhone 15 has three display connectors under a single EMI shield. Remove the four screws securing the shield, then disconnect the digitiser, OLED, and front camera/sensor cables in that order. Do not apply lateral force — always lift vertically.

## Step 4 — Transfer Components

The earpiece mesh, front camera, and Face ID sensor module must be transferred to the new panel. Use the correct JIS screwdrivers for the earpiece bracket. Take care with the Face ID flex — it is extremely fragile and replacement requires Apple authorisation.

## Step 5 — Install the New Display

Connect the cables in reverse order. Snap the EMI shield back and confirm all connectors are seated flush before fitting the screw bracket. Power on briefly to test touch and Face ID before applying fresh adhesive.

## Step 6 — Seal and Test

Use pre-cut IP67 adhesive strips. Warm the display bezel evenly with a heat mat, press firmly for 60 seconds, and allow to cure for 10 minutes before handling. Test screen brightness, touch sensitivity, True Tone, and ProMotion at 120Hz.

## Common Pitfalls

- Overtightening display screws causes backlight bleeding
- Reusing old adhesive leads to IP rating failure
- Not disconnecting the battery first risks logic board damage

All iPhone 15 OLED panels from MobileSentrix include a 12-month warranty and are tested for True Tone compatibility.
    `.trim(),
    category: "Repair Guides",
    author: authors.tom,
    date: "2026-05-14",
    readTime: 8,
    image: unsplash("1510557880182-3d4d3cba35a5"),
    tags: ["iPhone 15", "Screen Replacement", "OLED", "Repair Guide"],
    featured: true,
  },
  {
    id: "2",
    slug: "uk-mobile-repair-market-2026-report",
    title: "UK Mobile Repair Market 2026: Growth, Trends & What It Means for Your Shop",
    excerpt:
      "The UK repair economy is booming. We break down the latest figures, the impact of right-to-repair legislation, and how independent shops are capitalising.",
    content: `
## Market Overview

The UK mobile device repair market reached an estimated £1.4 billion in 2025 and is projected to grow at a CAGR of 8.3% through 2028, according to industry analysts. Three forces are accelerating this growth: rising device prices, right-to-repair legislation, and growing consumer environmental awareness.

## Right-to-Repair: What Changed in 2025

The UK's updated Product Security and Telecommunications Infrastructure Act now requires manufacturers to make spare parts and repair documentation available for a minimum of seven years post-sale. For independent repair businesses, this is transformative — it legitimises third-party repair and puts pressure on OEMs to support the ecosystem rather than fight it.

## Samsung & Apple Independent Repair Programmes

Both manufacturers expanded their independent repair programmes in the UK last year. Apple's Independent Repair Provider programme now covers the full Mac and iPhone range; Samsung's equivalent programme has enrolled over 3,000 UK shops. MobileSentrix is an authorised parts supplier for both programmes.

## What This Means for Independent Shops

The data is clear: shops that invest in quality tooling, OEM-grade parts, and staff training are capturing the lion's share of the growth. Key takeaways:

- Average repair ticket value is up 14% year-on-year
- Battery and screen replacements remain the highest-volume repairs (combined 68% of jobs)
- MacBook and laptop repairs are the fastest-growing segment (+29% YoY)
- Water damage and microsoldering are the highest-margin services

## MobileSentrix Trade Account Impact

Our trade account holders grew revenue by an average of 22% in 2025 compared to non-account customers, driven by bulk pricing, priority stock access, and dedicated account management. If you're not already on a trade account, see our tiers starting from £0 minimum spend.
    `.trim(),
    category: "Industry News",
    author: authors.priya,
    date: "2026-05-08",
    readTime: 6,
    image: unsplash("1611532736597-de2d4265fba3"),
    tags: ["Market Report", "UK Repair", "Right to Repair", "Business"],
    featured: true,
  },
  {
    id: "3",
    slug: "samsung-s25-ultra-battery-replacement-tips",
    title: "Samsung Galaxy S25 Ultra Battery Replacement: Pro Tips from the Bench",
    excerpt:
      "The S25 Ultra's pull-tab battery adhesive is a game-changer — if you know how to use it. Our technicians share hard-won bench tips.",
    content: `
## Introduction

Samsung's Galaxy S25 Ultra moved away from stretch-release adhesive to a pull-tab system similar to Apple's iPhone. On paper it's simpler; in practice, getting it right first time requires knowing the exact angle and speed of the pull.

## Preparation

Heat the rear glass to 65°C for 90 seconds using a heat mat. This softens the outer frame adhesive but not the battery tabs — a critical distinction. Never exceed 75°C; lithium cells become unstable above 60°C of direct heat.

## The Pull Technique

Both pull tabs exit from the bottom of the device at approximately 45° toward the screen edge (not straight down). Grip the tab with flat-nose pliers to avoid tearing, and pull in one smooth, slow motion at no more than 25° from parallel to the battery surface. If a tab snaps, apply isopropyl alcohol (90%+) under the battery edge and allow 60 seconds before using a plastic card to lever from the bottom.

## Calibrating the New Cell

After fitting an MS-SS25U-4900 cell, discharge to 20%, then charge to 100% on a 25W charger before using fast-charge. This initial calibration cycle improves the accuracy of the battery percentage indicator and reduces first-week capacity fluctuation.

## Re-adhesion

The S25 Ultra uses a pre-cut rear glass gasket. Remove the protective film only after component reassembly — fingerprint oils on the adhesive surface are the leading cause of re-sealing failures. Press the rear glass on a flat surface for 5 minutes with gentle, even pressure.
    `.trim(),
    category: "Repair Guides",
    author: authors.tom,
    date: "2026-04-29",
    readTime: 5,
    image: unsplash("1611396000732-f8c9a933424f"),
    tags: ["Samsung", "S25 Ultra", "Battery", "Repair Tips"],
  },
  {
    id: "4",
    slug: "ms-pro-toolkit-v3-spotlight",
    title: "Product Spotlight: MS Pro Toolkit V3 — Built for Modern Repair Shops",
    excerpt:
      "We redesigned our best-selling toolkit from scratch. Here's what changed, why we changed it, and who it's built for.",
    content: `
## Why We Redesigned

The original MS Pro Toolkit launched in 2021 and shipped over 12,000 units to UK repair shops. Customer feedback over four years pointed to three clear areas for improvement: driver ergonomics, magnetisation longevity, and case durability. The V3 addresses all three.

## What's New in V3

**Precision Shaft Steel**: We switched from S2 to S2+ alloy, increasing torsional strength by 18% while keeping the same slim profile required for Pentalobe and Tri-point work.

**Ergonomic Handles**: The new handle is 4mm shorter with a wider diameter grip and a dual-durometer coating — hard plastic core with a soft-touch rubber over-mould. Reduces hand fatigue during high-volume repair days by an estimated 30% according to our beta testers.

**Re-magnetisation Tool Included**: The V3 kit includes a compact magnetiser/demagnetiser block. Magnetise bits before use, demagnetise before storage to prevent long-term bit degradation.

**Roll Case**: The old zipper pouch is gone. The new canvas roll case lays completely flat on a workbench and hangs on any standard peg board hook.

## Who Should Upgrade

If you're running more than 15 repairs per week, the ergonomic improvements alone justify the upgrade. If you're still on original V1 or V2 with worn tips, the cost of one dropped screw per week more than pays for the kit within a month.

## Pricing

The MS Pro Toolkit V3 is available on trade accounts from £34.99 (inc. VAT) with free UK delivery on orders over £50.
    `.trim(),
    category: "Product Spotlight",
    author: authors.sarah,
    date: "2026-04-18",
    readTime: 4,
    image: unsplash("1581092918056-0c4c3aebb8e9"),
    tags: ["Tools", "Product Launch", "Toolkit", "Workshop"],
  },
  {
    id: "5",
    slug: "growing-your-repair-business-trade-accounts",
    title: "5 Ways a Trade Account Accelerates Your Repair Business Growth",
    excerpt:
      "The difference between a part-time bench technician and a six-figure repair business often comes down to buying power. Here's how to leverage a trade account.",
    content: `
## The Economics of a Trade Account

Independent repair technicians operating without a trade account typically pay retail or near-retail for parts. At 20–30% margins, a single dropped screen or returned device can wipe out a day's profit. Trade account pricing restructures your economics fundamentally.

## 1. Tiered Pricing Compounds Over Time

At MobileSentrix, every £1 you spend on trade moves you toward higher discount tiers. A shop spending £2,000/month at the Silver tier (12% discount) saves over £2,880 annually compared to retail pricing. At the Gold tier, annual savings exceed £12,000 per £5k/month in spend.

## 2. Credit Terms Smooth Cash Flow

Net-14 and Net-30 invoicing means you can repair and invoice customers before the parts cost hits your account. For growing shops with multiple ongoing jobs, this working capital flexibility is often more valuable than the discount itself.

## 3. Dedicated Account Management

From the Silver tier upward, every MobileSentrix account gets a named account manager. They know your buying patterns, flag relevant new stock, and can reserve high-demand components during shortage periods — an advantage that proved critical during 2024's OLED panel supply crunch.

## 4. Faster Stock Turnaround

Trade account orders placed before 4:30pm ship same-day, guaranteed. For retail customers, same-day dispatch requires order placement before 2pm. When a customer is waiting for a repair, those two hours matter.

## 5. First Access to New Products

New product launches, end-of-line clearance, and refurbished grade stock are made available to trade account holders 48 hours before general availability. In a competitive market, being first to offer a new device repair is a meaningful differentiator.
    `.trim(),
    category: "Business Tips",
    author: authors.priya,
    date: "2026-04-05",
    readTime: 6,
    image: unsplash("1664575602554-2842ce9b9b63"),
    tags: ["Business Growth", "Trade Account", "Pricing", "Cash Flow"],
  },
  {
    id: "6",
    slug: "microsoldering-beginners-guide-2026",
    title: "Microsoldering in 2026: Is It Worth Learning for Your Shop?",
    excerpt:
      "Board-level repair is no longer niche. We look at the tools, training, and ROI for shops considering adding microsoldering services.",
    content: `
## Why Microsoldering Is Having a Moment

Three years ago, microsoldering was the domain of specialist data recovery shops. Today, it's increasingly expected even by general repair customers — largely because device manufacturers are making modular repair harder, pushing more faults to the board level.

Common microsoldering jobs now entering mainstream repair shops include: iPhone charging IC replacement, Samsung power button flex pads, MacBook liquid damage triage, and no-power fault diagnosis.

## What Equipment Do You Actually Need?

You don't need a £5,000 setup to start. A production-ready microsoldering station can be built for £400–£700:

- **Soldering station**: JBC CD-2SHE or Hakko FX-951 (£180–£250)
- **Hot air rework station**: Quick 861DW (£90)
- **Microscope**: AmScope SE305R-PZ binocular (£120)
- **Flux**: Amtech NC-559-V2 (£15)
- **Solder wire**: MG Chemicals 63/37 0.5mm (£12)

## The Learning Curve

Basic through-hole work takes a weekend to learn competently. SMD component replacement (caps, resistors, inductors) takes 4–6 weeks of regular practice. IC reballing and CPU-level work is a 3–6 month journey. Most shops find that battery connector and charging port pad repair — achievable within 4–6 weeks — already opens a meaningful new revenue stream.

## ROI Calculation

A MacBook water damage diagnosis and charging IC replacement job bills at £120–£180. Equipment pays for itself after 3–5 jobs. With an average of 8–12 such jobs per month in a typical mid-sized UK city shop, annual microsoldering revenue of £12,000–£25,000 is achievable within the first year of adding the service.

MobileSentrix stocks a full range of microsoldering consumables and tools for UK next-day delivery.
    `.trim(),
    category: "Tech Insights",
    author: authors.james,
    date: "2026-03-22",
    readTime: 7,
    image: unsplash("1518770660439-4636190af475"),
    tags: ["Microsoldering", "Board Repair", "Training", "Revenue"],
  },
  {
    id: "7",
    slug: "google-pixel-9-display-replacement-guide",
    title: "Google Pixel 9 Display Replacement: What's Different from Pixel 8",
    excerpt:
      "Google changed the display connector routing and adhesive formulation on the Pixel 9. Here's what to watch out for before you open one.",
    content: `
## Key Differences at a Glance

The Pixel 9 retains much of the Pixel 8 chassis architecture but introduces three changes relevant to screen replacement: a new mid-frame clip pattern, relocated display cable routing, and a stronger IP68-rated adhesive formulation.

## Mid-Frame Clips

Where the Pixel 8 used 14 clip points around the display perimeter, the Pixel 9 uses 18 — with four additional clips at the corners. These corner clips require a wider pry pick angle (approximately 30° rather than the 15° used on the 8). Rushing this step on the Pixel 9 is the number one cause of visible frame damage post-repair.

## Display Cable Routing

On the Pixel 8, the display cable ran vertically along the left side of the frame. On the Pixel 9, Google rerouted this cable under the wireless charging coil, which must be partially detached to access the display connector. Do not attempt to flex the cable over the coil — breakage at this point voids the new panel.

## New Adhesive Formula

Google switched to a silicone-hybrid adhesive on the Pixel 9 that requires higher activation temperature than the acrylic used on the 8. We recommend 80°C for 90 seconds rather than the 70°C / 60 second approach for older Pixels. Pre-cut gasket kits for the Pixel 9 (part code MS-GP9-GASKET) are available in our accessories section.

## Testing Protocol

After reassembly, verify: touch response (full screen), face unlock, ambient light sensor, and DC-dimming function. The Pixel 9 ambient light sensor is located under the top-left corner of the display and is particularly sensitive to adhesive intrusion.
    `.trim(),
    category: "Repair Guides",
    author: authors.james,
    date: "2026-03-10",
    readTime: 5,
    image: unsplash("1512941937-efe8c7b0f8ad"),
    tags: ["Google Pixel", "Pixel 9", "Screen Replacement", "Repair"],
  },
  {
    id: "8",
    slug: "choosing-grade-a-vs-aftermarket-screens",
    title: "Grade A OEM vs Aftermarket Screens: An Honest Comparison",
    excerpt:
      "The debate isn't as black and white as suppliers make it seem. We break down when to use each grade and how to explain the difference to customers.",
    content: `
## The Grading System Explained

The mobile parts industry uses an inconsistent grading vocabulary, which causes significant confusion. At MobileSentrix, we use a standardised internal grading system:

**OEM Grade A (Original)**: Panels pulled from new overstock or returns, tested and repackaged. Original Apple/Samsung manufacturing, full colour accuracy, ProMotion/LTPO support where applicable.

**Premium Aftermarket (INCELL/AMOLED)**: Third-party manufactured panels meeting or exceeding OEM specifications. Best-in-class INCELL panels now achieve Delta-E colour accuracy below 2.0, which is indistinguishable to 95% of consumers.

**Standard Aftermarket**: Budget panels for price-sensitive repairs. Adequate for secondary devices and insurance company batches but noticeably inferior in brightness and outdoor visibility.

## When to Use OEM Grade A

- Apple ProMotion devices where 120Hz is a selling point
- Professional photographers and creative professionals
- Customers who specifically request OEM parts
- Warranty/insurance work requiring documented authenticity

## When Premium Aftermarket Makes Sense

- Budget-conscious customers where cost is the primary concern
- Older devices (3+ years) where part cost should be proportional to device value
- Second device repairs (customers' work phones, children's devices)
- Trade-in preparation where resale value doesn't justify OEM pricing

## Customer Communication

We recommend a transparent two-price approach: quote both options with a brief explanation. In our experience, approximately 60% of customers choose OEM when given the option; 40% opt for premium aftermarket on cost grounds. Giving customers the choice builds trust and increases repeat business.
    `.trim(),
    category: "Tech Insights",
    author: authors.sarah,
    date: "2026-02-28",
    readTime: 6,
    image: unsplash("1601972599720-36538648af55"),
    tags: ["OEM Parts", "Aftermarket", "Screen Quality", "Customer Service"],
  },
  {
    id: "9",
    slug: "macbook-repair-opportunity-2026",
    title: "MacBook Repair: The Biggest Untapped Opportunity for UK Phone Shops",
    excerpt:
      "The average MacBook repair ticket is 4× a phone repair. Most UK phone shops have the skills — they just haven't made the leap.",
    content: `
## The Numbers

A standard iPhone 14 screen repair bills at £80–£120. A MacBook Pro 14" keyboard replacement: £220–£350. A MacBook Air M2 battery replacement: £180–£240. The skill overlap is significant; the revenue uplift is enormous.

## Skills Transfer

If your shop already handles:
- Fine screwdriver work → MacBook is similar torque, smaller screws
- Screen replacement → MacBook screen swap is mechanically comparable to a large Android tablet
- Board-level diagnosis → Mac board layout is well-documented and logical

The primary upskilling needed is familiarity with macOS diagnostics (Apple Configurator 2 and ASD diagnostics) and the Apple Silicon architecture differences between M1, M2, and M3 generation logic boards.

## Stock Requirements

Starting a MacBook repair service doesn't require deep stock. Begin with:
- MacBook Air M1/M2 battery cells (highest volume)
- MacBook Pro 13/14" keyboard assemblies (most common repair)
- USB-C charging boards for 2018–2023 models
- Thermal paste and keyboard backlight strips

All available from MobileSentrix with trade account pricing. Our MacBook parts category has grown 40% in 12 months.

## Marketing Your New Service

Google Business Profile is the single most effective channel. Add "MacBook repair" and "laptop repair" to your service list and ensure your address and hours are current. Apple Maps listings are also increasingly important — add them if you haven't.

Partnering with local IT support companies is a high-value route: they often lack physical repair capability and will refer Mac hardware jobs directly to shops they trust.
    `.trim(),
    category: "Business Tips",
    author: authors.priya,
    date: "2026-02-14",
    readTime: 5,
    image: unsplash("1517336714731-489689fd1ca8"),
    tags: ["MacBook", "Laptop Repair", "Business Growth", "Diversification"],
  },
];

export const getCategoryColor = (cat: BlogCategory): string => {
  const map: Record<BlogCategory, string> = {
    "Repair Guides": "bg-blue-100 text-blue-700",
    "Industry News": "bg-violet-100 text-violet-700",
    "Product Spotlight": "bg-amber-100 text-amber-700",
    "Business Tips": "bg-emerald-100 text-emerald-700",
    "Tech Insights": "bg-rose-100 text-rose-700",
  };
  return map[cat] ?? "bg-gray-100 text-gray-700";
};

export const getCategoryDot = (cat: BlogCategory): string => {
  const map: Record<BlogCategory, string> = {
    "Repair Guides": "bg-blue-500",
    "Industry News": "bg-violet-500",
    "Product Spotlight": "bg-amber-500",
    "Business Tips": "bg-emerald-500",
    "Tech Insights": "bg-rose-500",
  };
  return map[cat] ?? "bg-gray-400";
};

export const allCategories: BlogCategory[] = [
  "Repair Guides",
  "Industry News",
  "Product Spotlight",
  "Business Tips",
  "Tech Insights",
];