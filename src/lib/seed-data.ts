import { Product } from "@/types";

export const INITIAL_PRODUCTS: Product[] = [
  // ----------------------------------------------------
  // CATEGORY 1: THREAD BANGLES
  // ----------------------------------------------------
  {
    id: "tb-001",
    slug: "royal-kundan-silk-bangle-set",
    name: "Royal Wine Kundan Silk Thread Bangle Set",
    category: "thread-bangles",
    categoryName: "Thread Bangles",
    description:
      "Handcrafted pair of statement bangles wrapped in lustrous deep wine mulberry silk thread, embellished with traditional floral Kundan stones and antique gold zari wire. Designed for festive celebrations, weddings, and special family gatherings.",
    storyNotes:
      "Each pair is carefully hand-wrapped in our Andhra Pradesh home studio, taking over 3 hours of patient winding and stone setting to ensure smooth edges and stone durability.",
    materials: [
      "Pure Mulberry Silk Thread",
      "Kundan Cut Stones",
      "Gold Zari Cord",
      "Durable Metal Core",
    ],
    price: 649,
    originalPrice: 799,
    status: "made-to-order",
    preparationDays: 4,
    images: [
      "/products/thread-bangles/royal-kundan-wine-front.svg",
      "/products/thread-bangles/royal-kundan-wine-angle.svg",
      "/products/thread-bangles/royal-kundan-wine-macro.svg",
    ],
    viewer360: {
      enabled: true,
      type: "frame-sequence",
      frames: [
        "/3dview/royal-wine-bangle/01.svg",
        "/3dview/royal-wine-bangle/02.svg",
        "/3dview/royal-wine-bangle/03.svg",
        "/3dview/royal-wine-bangle/04.svg",
        "/3dview/royal-wine-bangle/05.svg",
        "/3dview/royal-wine-bangle/06.svg",
        "/3dview/royal-wine-bangle/07.svg",
        "/3dview/royal-wine-bangle/08.svg",
      ],
      fallbackAngles: [
        {
          angle: "front",
          label: "Front Elevation",
          url: "/products/thread-bangles/royal-kundan-wine-front.svg",
        },
        {
          angle: "side",
          label: "Side & Zari Profile",
          url: "/products/thread-bangles/royal-kundan-wine-angle.svg",
        },
        {
          angle: "macro",
          label: "Stone Setting Macro",
          url: "/products/thread-bangles/royal-kundan-wine-macro.svg",
        },
      ],
    },
    availableSizes: ["2.2", "2.4", "2.6", "2.8", "2.10"],
    availableColors: [
      { name: "Deep Wine / Burgundy", hex: "#681B2B" },
      { name: "Emerald Forest Green", hex: "#1B4332" },
      { name: "Royal Sapphire Blue", hex: "#1D3557" },
      { name: "Rani Pink", hex: "#C2185B" },
    ],
    customizationAvailable: true,
    customizationGuidelines:
      "Can be customized to match your specific saree blouse fabric or festive outfit color scheme.",
    tags: ["bangles", "silk thread", "kundan", "wedding", "festive", "wine"],
    sku: "BB-TB-001",
    featured: true,
    isPopular: true,
    createdAt: "2026-08-01T10:00:00Z",
  },
  {
    id: "tb-002",
    slug: "festive-emerald-kundan-kada-pair",
    name: "Festive Emerald Green Silk Kada Pair",
    category: "thread-bangles",
    categoryName: "Thread Bangles",
    description:
      "A pair of statement kadas wrapped in rich emerald green silk thread with sparkling floral stone work. Features reinforced inner lining for lasting comfort throughout long wedding events.",
    storyNotes:
      "Crafted with double-ply silk thread to provide a smooth, velvety finish that does not fray.",
    materials: [
      "Emerald Green Silk Thread",
      "Faceted Rhinestones",
      "Brass Base Frame",
    ],
    price: 499,
    originalPrice: 599,
    status: "ready-to-ship",
    preparationDays: 1,
    readyToShipQuantity: 6,
    images: [
      "/products/thread-bangles/festive-emerald-kada-front.svg",
      "/products/thread-bangles/festive-emerald-kada-detail.svg",
    ],
    viewer360: {
      enabled: false,
      type: "multi-angle-fallback",
      fallbackAngles: [
        {
          angle: "front",
          label: "Direct View",
          url: "/products/thread-bangles/festive-emerald-kada-front.svg",
        },
        {
          angle: "detail",
          label: "Detail Angle",
          url: "/products/thread-bangles/festive-emerald-kada-detail.svg",
        },
      ],
    },
    availableSizes: ["2.4", "2.6", "2.8"],
    availableColors: [
      { name: "Emerald Green", hex: "#1B4332" },
      { name: "Gold Ochre", hex: "#D4AF37" },
    ],
    customizationAvailable: false,
    tags: ["bangles", "emerald", "kada", "ready to ship", "pair"],
    sku: "BB-TB-002",
    featured: true,
    createdAt: "2026-08-05T10:00:00Z",
  },
  {
    id: "tb-003",
    slug: "rani-pink-gold-bridal-bangle-set",
    name: "Rani Pink & Antique Gold Bridal Set (Set of 8)",
    category: "thread-bangles",
    categoryName: "Thread Bangles",
    description:
      "A complete festive bridal ensemble featuring 2 heavy centre kadas and 6 delicate thin side bangles with gold ball chains and micro-zircon embellishments.",
    storyNotes:
      "Handmade in Andhra Pradesh. Designed specifically to complement traditional South Indian silk sarees (Pattu sarees).",
    materials: [
      "Rani Pink Silk Thread",
      "Micro Zircons",
      "Gold Ball Chain",
      "Alloy Core",
    ],
    price: 899,
    originalPrice: 1099,
    status: "made-to-order",
    preparationDays: 5,
    images: [
      "/products/thread-bangles/rani-pink-bridal-set.svg",
    ],
    viewer360: {
      enabled: true,
      type: "frame-sequence",
      frames: [
        "/3dview/bridal-silk-bangle/01.svg",
        "/3dview/bridal-silk-bangle/02.svg",
        "/3dview/bridal-silk-bangle/03.svg",
        "/3dview/bridal-silk-bangle/04.svg",
        "/3dview/bridal-silk-bangle/05.svg",
        "/3dview/bridal-silk-bangle/06.svg",
        "/3dview/bridal-silk-bangle/07.svg",
        "/3dview/bridal-silk-bangle/08.svg",
      ],
      fallbackAngles: [
        {
          angle: "front",
          label: "Full Set Stack",
          url: "/products/thread-bangles/rani-pink-bridal-set.svg",
        },
      ],
    },
    availableSizes: ["2.2", "2.4", "2.6", "2.8", "2.10"],
    availableColors: [
      { name: "Rani Pink", hex: "#C2185B" },
      { name: "Crimson Red", hex: "#9B111E" },
      { name: "Marigold Yellow", hex: "#F59E0B" },
    ],
    customizationAvailable: true,
    customizationGuidelines:
      "Provide your exact saree border shade for an exact color match.",
    tags: ["bangles", "bridal", "rani pink", "pattu saree", "festive set"],
    sku: "BB-TB-003",
    featured: false,
    createdAt: "2026-08-10T10:00:00Z",
  },
  {
    id: "tb-004",
    slug: "daily-wear-classic-thread-bangles",
    name: "Classic Daily Wear Silk Bangles (Set of 4)",
    category: "thread-bangles",
    categoryName: "Thread Bangles",
    description:
      "Minimalist, smooth silk-wrapped daily wear bangles without heavy stones. Lightweight, snag-free, and ideal for office, college, or casual ethnic wear.",
    storyNotes:
      "Finished with water-resistant sealant to protect the silk thread during everyday handling.",
    materials: ["Premium Silk Thread", "Smooth Metal Core"],
    price: 380,
    originalPrice: 450,
    status: "ready-to-ship",
    preparationDays: 1,
    readyToShipQuantity: 10,
    images: [
      "/products/thread-bangles/daily-wear-classic-bangles.svg",
    ],
    viewer360: {
      enabled: false,
      type: "multi-angle-fallback",
      fallbackAngles: [
        {
          angle: "front",
          label: "Set Profile",
          url: "/products/thread-bangles/daily-wear-classic-bangles.svg",
        },
      ],
    },
    availableSizes: ["2.4", "2.6", "2.8"],
    availableColors: [
      { name: "Teal Turquoise", hex: "#0D9488" },
      { name: "Mustard Gold", hex: "#CA8A04" },
      { name: "Olive Green", hex: "#65A30D" },
      { name: "Burgundy Wine", hex: "#681B2B" },
    ],
    customizationAvailable: false,
    tags: ["bangles", "daily wear", "minimal", "lightweight", "ready to ship"],
    sku: "BB-TB-004",
    featured: false,
    createdAt: "2026-08-12T10:00:00Z",
  },

  // ----------------------------------------------------
  // CATEGORY 2: YARN CROCHET
  // ----------------------------------------------------
  {
    id: "yc-001",
    slug: "sunflower-cotton-crochet-tote-bag",
    name: "Handcrafted Sunflower Cotton Yarn Tote Bag",
    category: "yarn-crochet",
    categoryName: "Yarn Crochet",
    description:
      "A charming grandma-square style tote bag crocheted by hand using 100% breathable organic cotton yarn. Features vibrant blooming sunflower motifs on a warm cream canvas with reinforced double-stitched shoulder straps.",
    storyNotes:
      "Requires more than 14 individual crocheted sunflower squares hand-joined with meticulous yarn seams. Sturdy enough for books, tablets, and daily essentials.",
    materials: [
      "100% Organic Cotton Yarn",
      "Cotton Inner Fabric Lining",
      "Reinforced Crochet Straps",
    ],
    price: 850,
    originalPrice: 999,
    status: "made-to-order",
    preparationDays: 6,
    images: [
      "/products/yarn-crochet/sunflower-tote-front.svg",
      "/products/yarn-crochet/sunflower-tote-strap.svg",
    ],
    viewer360: {
      enabled: true,
      type: "frame-sequence",
      frames: [
        "/3dview/sunflower-tote/01.svg",
        "/3dview/sunflower-tote/02.svg",
        "/3dview/sunflower-tote/03.svg",
        "/3dview/sunflower-tote/04.svg",
        "/3dview/sunflower-tote/05.svg",
        "/3dview/sunflower-tote/06.svg",
        "/3dview/sunflower-tote/07.svg",
        "/3dview/sunflower-tote/08.svg",
      ],
      fallbackAngles: [
        {
          angle: "front",
          label: "Full Tote View",
          url: "/products/yarn-crochet/sunflower-tote-front.svg",
        },
        {
          angle: "detail",
          label: "Sunflower Stitch Detail",
          url: "/products/yarn-crochet/sunflower-tote-strap.svg",
        },
      ],
    },
    availableSizes: ["Standard (14 x 15 inches)"],
    availableColors: [
      { name: "Cream & Sunflower Yellow", hex: "#F59E0B" },
      { name: "Sage Green & Daisy White", hex: "#65A30D" },
    ],
    customizationAvailable: true,
    customizationGuidelines:
      "Optionally add custom initials embroidered onto the strap corner.",
    tags: ["crochet", "bag", "tote", "sunflower", "cotton", "handmade"],
    sku: "BB-YC-001",
    featured: true,
    isPopular: true,
    createdAt: "2026-08-02T10:00:00Z",
  },
  {
    id: "yc-002",
    slug: "crochet-floral-blossom-bookmarks",
    name: "Floral Blossom Crochet Bookmark (Pack of 2)",
    category: "yarn-crochet",
    categoryName: "Yarn Crochet",
    description:
      "A delightful pair of hand-knitted floral bookmarks with delicate dangling leaf vines. A thoughtful, heartfelt gift for book lovers, students, and avid readers.",
    storyNotes:
      "Made with ultra-fine Mercerized cotton thread to lay flat between pages without bending book spines.",
    materials: [
      "Mercerized Cotton Thread",
      "Wood Accent Bead",
      "Stitched Leaf Tendril",
    ],
    price: 180,
    originalPrice: 220,
    status: "ready-to-ship",
    preparationDays: 1,
    readyToShipQuantity: 15,
    images: [
      "/products/yarn-crochet/crochet-floral-bookmark.svg",
      "/products/yarn-crochet/crochet-floral-inbook.svg",
    ],
    viewer360: {
      enabled: false,
      type: "multi-angle-fallback",
      fallbackAngles: [
        {
          angle: "front",
          label: "In-Book Display",
          url: "/products/yarn-crochet/crochet-floral-bookmark.svg",
        },
      ],
    },
    availableSizes: ["Standard (10 inches length)"],
    availableColors: [
      { name: "Pastel Rose Pink & Mint", hex: "#F472B6" },
      { name: "Lavender & Ivory", hex: "#A78BFA" },
      { name: "Sunflower Yellow & Leaf Green", hex: "#FBBF24" },
    ],
    customizationAvailable: false,
    tags: ["crochet", "bookmark", "floral", "gift", "ready to ship"],
    sku: "BB-YC-002",
    featured: true,
    createdAt: "2026-08-08T10:00:00Z",
  },
  {
    id: "yc-003",
    slug: "mini-sunflower-pot-crochet-decor",
    name: "Evergreen Sunflower Desk Plush Decor in Clay Pot",
    category: "yarn-crochet",
    categoryName: "Yarn Crochet",
    description:
      "A cheerful forever-blooming sunflower potted in a soft yarn-wrapped base with poseable wire stems. Sits perfectly on study desks, work tables, or car dashboards.",
    storyNotes:
      "Handcrafted with soft milk cotton yarn. Needs zero watering and brings perpetual sunshine to your workspace.",
    materials: [
      "Milk Cotton Yarn",
      "Hypoallergenic Polyfill",
      "Flexible Floral Core",
    ],
    price: 320,
    originalPrice: 380,
    status: "ready-to-ship",
    preparationDays: 1,
    readyToShipQuantity: 8,
    images: [
      "/products/yarn-crochet/sunflower-desk-plush-pot.svg",
    ],
    viewer360: {
      enabled: false,
      type: "multi-angle-fallback",
      fallbackAngles: [
        {
          angle: "front",
          label: "Desk View",
          url: "/products/yarn-crochet/sunflower-desk-plush-pot.svg",
        },
      ],
    },
    availableSizes: ["Height: 6 inches"],
    availableColors: [
      { name: "Vibrant Sunflower", hex: "#F59E0B" },
      { name: "Pastel Daisy White", hex: "#F3F4F6" },
      { name: "Tulip Coral Red", hex: "#FB7185" },
    ],
    customizationAvailable: false,
    tags: ["crochet", "decor", "sunflower", "desk accessory", "plush"],
    sku: "BB-YC-003",
    featured: false,
    createdAt: "2026-08-14T10:00:00Z",
  },
  {
    id: "yc-004",
    slug: "pastel-daisy-crochet-coasters",
    name: "Pastel Daisy Flower Coasters (Set of 4)",
    category: "yarn-crochet",
    categoryName: "Yarn Crochet",
    description:
      "A set of 4 thick, absorbent daisy-shaped drink coasters. Protects coffee tables and dining surfaces while adding a lovely handcrafted charm to your morning tea ritual.",
    storyNotes:
      "Made with double-strand cotton yarn to ensure heat insulation and fast absorption of condensation.",
    materials: ["100% Absorbent Cotton Yarn"],
    price: 360,
    originalPrice: 420,
    status: "made-to-order",
    preparationDays: 3,
    images: [
      "/products/yarn-crochet/daisy-coasters-set.svg",
    ],
    viewer360: {
      enabled: false,
      type: "multi-angle-fallback",
      fallbackAngles: [
        {
          angle: "front",
          label: "Coaster Set",
          url: "/products/yarn-crochet/daisy-coasters-set.svg",
        },
      ],
    },
    availableSizes: ["Diameter: 4.5 inches"],
    availableColors: [
      { name: "Assorted Pastel Mix", hex: "#E9D5FF" },
      { name: "Monochrome Cream & Sand", hex: "#D6D3D1" },
    ],
    customizationAvailable: true,
    customizationGuidelines:
      "Choose any custom 4-color combination for your coaster set.",
    tags: ["crochet", "coasters", "daisy", "home decor", "tableware"],
    sku: "BB-YC-004",
    featured: false,
    createdAt: "2026-08-16T10:00:00Z",
  },
  {
    id: "yc-005",
    slug: "strawberry-charm-crochet-keychain",
    name: "Handmade Strawberry & Flower Charm Keychain",
    category: "yarn-crochet",
    categoryName: "Yarn Crochet",
    description:
      "An adorable miniature strawberry with tiny stitched seeds, green calyx, and baby flower accent on a sturdy antique brass clasp ring.",
    storyNotes:
      "Tightly crocheted with smooth anti-pilling yarn so it stays cute and intact on daily keychains or backpacks.",
    materials: [
      "Anti-pilling Cotton Blend Yarn",
      "Polyfill Stuffing",
      "Antique Brass Swivel Ring",
    ],
    price: 150,
    originalPrice: 190,
    status: "ready-to-ship",
    preparationDays: 1,
    readyToShipQuantity: 20,
    images: [
      "/products/yarn-crochet/strawberry-keychain-charm.svg",
    ],
    viewer360: {
      enabled: false,
      type: "multi-angle-fallback",
      fallbackAngles: [
        {
          angle: "front",
          label: "Keychain Hook",
          url: "/products/yarn-crochet/strawberry-keychain-charm.svg",
        },
      ],
    },
    availableSizes: ["Standard Charm (2.5 inches)"],
    availableColors: [
      { name: "Classic Berry Red", hex: "#DC2626" },
      { name: "Pastel Sakura Pink", hex: "#F472B6" },
    ],
    customizationAvailable: false,
    tags: ["crochet", "keychain", "strawberry", "charm", "ready to ship"],
    sku: "BB-YC-005",
    featured: false,
    createdAt: "2026-08-18T10:00:00Z",
  },

  // ----------------------------------------------------
  // CATEGORY 3: CUSTOM CREATIONS
  // ----------------------------------------------------
  {
    id: "cc-001",
    slug: "bespoke-bridal-silk-bangle-ensemble",
    name: "Bespoke Bridal Silk Bangle Ensemble (Custom Designed)",
    category: "custom-creations",
    categoryName: "Custom Creations",
    description:
      "A fully customized bridal bangle set designed exclusively to match your wedding saree, lehenga, or reception outfit. You can send us your outfit photo, preferred stone patterns, and exact wrist measurements.",
    storyNotes:
      "Crafted exclusively per order with personal consultations over WhatsApp with our home artisan. A 50% advance is required to begin material sourcing and pattern drafting.",
    materials: [
      "Custom Colored Pure Silk Threads",
      "Zircon & Kundan Stones",
      "Zari Filigree",
      "Reinforced Core",
    ],
    price: 1499,
    originalPrice: 1899,
    status: "made-to-order",
    preparationDays: 7,
    images: [
      "/products/custom-creations/bespoke-bridal-ensemble.svg",
    ],
    viewer360: {
      enabled: false,
      type: "multi-angle-fallback",
      fallbackAngles: [
        {
          angle: "front",
          label: "Custom Bridal Palette",
          url: "/products/custom-creations/bespoke-bridal-ensemble.svg",
        },
      ],
    },
    availableSizes: ["Custom Size Specified by Customer", "2.2", "2.4", "2.6", "2.8", "2.10"],
    availableColors: [
      { name: "Custom Color Matching via Photo", hex: "#681B2B" },
    ],
    customizationAvailable: true,
    customizationGuidelines:
      "Submit your outfit photos and exact bangle count during custom order request.",
    tags: ["custom", "bridal", "bangles", "bespoke", "silk thread", "saree matching"],
    sku: "BB-CC-001",
    featured: true,
    isPopular: true,
    createdAt: "2026-08-01T10:00:00Z",
  },
  {
    id: "cc-002",
    slug: "personalized-crochet-gift-hamper",
    name: "Personalized Handmade Crochet Gift Hamper",
    category: "custom-creations",
    categoryName: "Custom Creations",
    description:
      "A customized artisanal gift set comprising your choice of handcrafted crochet items (e.g. customized tote bag + 2 floral bookmarks + sunflower desk pot + handwritten gift card in an eco-friendly gift box).",
    storyNotes:
      "Packaged in sustainable kraft boxes lined with dried floral petals and ribbon tie.",
    materials: [
      "100% Cotton Yarn Items",
      "Handmade Kraft Gift Box",
      "Handwritten Calligraphy Message Card",
    ],
    price: 1199,
    originalPrice: 1450,
    status: "made-to-order",
    preparationDays: 6,
    images: [
      "/products/custom-creations/personalized-gift-hamper.svg",
    ],
    viewer360: {
      enabled: false,
      type: "multi-angle-fallback",
      fallbackAngles: [
        {
          angle: "front",
          label: "Hamper Box Presentation",
          url: "/products/custom-creations/personalized-gift-hamper.svg",
        },
      ],
    },
    availableSizes: ["Standard Gift Box (10 x 8 x 4 in)"],
    availableColors: [
      { name: "Curated Custom Palette", hex: "#D4AF37" },
    ],
    customizationAvailable: true,
    customizationGuidelines:
      "Include recipient name and custom message to be written on the card.",
    tags: ["custom", "gift hamper", "crochet", "personalized", "handwritten card"],
    sku: "BB-CC-002",
    featured: true,
    createdAt: "2026-08-04T10:00:00Z",
  },
];
