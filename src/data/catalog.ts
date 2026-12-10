export type CategoryId = 'all' | 'fashion' | 'electronics' | 'beauty' | 'home';
export type ProductTypeTag =
  | 'all'
  | 'mobile'
  | 'watch'
  | 'dress'
  | 'shoes'
  | 'tech'
  | 'beauty'
  | 'home';

export interface ProductVariant {
  id: string;
  label: string;
  swatchHex: string;
}

export interface ProductReview {
  author: string;
  city: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  title: string;
  brand: string;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  itemType: Exclude<ProductTypeTag, 'all'>;
  price: number;
  mrp: number;
  rating: number;
  ratingCount: number;
  image?: string;
  svgKind?:
    | 'smart-tv'
    | 'linen-kurta'
    | 'leather-tote'
    | 'knit-sneakers'
    | 'anc-earbuds'
    | 'lip-fragrance'
    | 'night-cream'
    | 'sunscreen-guasha'
    | 'air-purifier'
    | 'dutch-oven'
    | 'brass-lamp'
    | 'wrap-dress'
    | 'party-dress'
    | 'analog-watch'
    | 'smartwatch'
    | 'smartphone'
    | 'flagship-phone'
    | 'casual-shoes'
    | 'hightop-shoes';
  tagline: string;
  description: string;
  highlights: string[];
  variants: ProductVariant[];
  variantLabel: string;
  inStock: boolean;
  deliveryDays: number;
  codEligible: boolean;
  featuredRank: number;
  reviews: ProductReview[];
}

export interface CategoryMeta {
  id: Exclude<CategoryId, 'all'>;
  label: string;
  shortDesc: string;
  startingPrice: number;
  itemCount: number;
  accentHex: string;
  surfaceClass: string;
  activeBorderClass: string;
  textAccentClass: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_marketplace_showcase_1796896012887.jpg';

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'fashion',
    label: 'Fashion',
    shortDesc: 'Dresses, analog watches, shoes, kurtas & totes',
    startingPrice: 1799,
    itemCount: 9,
    accentHex: '#b45309',
    surfaceClass: 'bg-amber-50/70',
    activeBorderClass: 'border-amber-600 bg-amber-50',
    textAccentClass: 'text-amber-800',
  },
  {
    id: 'electronics',
    label: 'Electronics',
    shortDesc: '5G phones, smartwatches, ANC audio & ultrabooks',
    startingPrice: 3999,
    itemCount: 7,
    accentHex: '#2874f0',
    surfaceClass: 'bg-blue-50/70',
    activeBorderClass: 'border-[#2874F0] bg-blue-50',
    textAccentClass: 'text-[#2874F0]',
  },
  {
    id: 'beauty',
    label: 'Beauty',
    shortDesc: 'Vitamin C serums, SPF fluid, EDP & lip colour',
    startingPrice: 899,
    itemCount: 4,
    accentHex: '#9f1239',
    surfaceClass: 'bg-rose-50/70',
    activeBorderClass: 'border-rose-700 bg-rose-50',
    textAccentClass: 'text-rose-800',
  },
  {
    id: 'home',
    label: 'Home Use',
    shortDesc: 'Espresso bars, HEPA purifiers, cookware & lamps',
    startingPrice: 2899,
    itemCount: 4,
    accentHex: '#047857',
    surfaceClass: 'bg-emerald-50/70',
    activeBorderClass: 'border-emerald-700 bg-emerald-50',
    textAccentClass: 'text-emerald-800',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'el-nova-phone',
    title: 'NovaPhone X15 Pro 5G AMOLED Smartphone (256GB)',
    brand: 'NovaTech',
    category: 'electronics',
    categoryLabel: 'Electronics',
    itemType: 'mobile',
    price: 29999,
    mrp: 36999,
    rating: 4.8,
    ratingCount: 6840,
    svgKind: 'smartphone',
    tagline: '120Hz Curved AMOLED · 50MP OIS Triple Camera · 80W Charge',
    description:
      'Flagship 5G mobile phone featuring a 6.7-inch 1.5K 120Hz AMOLED display, Sony IMX890 50MP OIS camera, 5500mAh silicon-carbon battery, and frosted Gorilla Glass back.',
    highlights: [
      '6.7-inch 120Hz 1.5K AMOLED with 2400 nits peak brightness',
      '50MP OIS main + 8MP ultrawide + 32MP 4K selfie camera',
      '80W SuperDart charger included (0 to 100% in 34 mins)',
      'Dual 5G SIM, IP65 splash protection & 4 years OS updates',
    ],
    variantLabel: 'Phone Color',
    variants: [
      { id: 'cobalt', label: 'Electric Cobalt', swatchHex: '#2563eb' },
      { id: 'violet', label: 'Titanium Violet', swatchHex: '#7c3aed' },
      { id: 'emerald', label: 'Emerald Mist', swatchHex: '#059669' },
      { id: 'copper', label: 'Sunset Copper', swatchHex: '#ea580c' },
    ],
    inStock: true,
    deliveryDays: 1,
    codEligible: true,
    featuredRank: 1,
    reviews: [
      {
        author: 'Karthik Reddy',
        city: 'Hyderabad',
        rating: 5,
        title: 'Best display and battery under 30k',
        comment: 'Electric Cobalt looks stunning in sunlight and camera night shots are sharp.',
        date: '08 Dec 2026',
      },
    ],
  },
  {
    id: 'fa-silk-dress',
    title: 'SilkBlend Pleated Midi Wrap & Festive Flare Dress',
    brand: 'Aurelia Loom',
    category: 'fashion',
    categoryLabel: 'Fashion',
    itemType: 'dress',
    price: 2499,
    mrp: 4299,
    rating: 4.8,
    ratingCount: 3120,
    svgKind: 'wrap-dress',
    tagline: 'Breathable mulberry-viscose drape · Concealed side pockets',
    description:
      'Effortless A-line silhouette dress crafted in lustrous silk-viscose crepe with defined waist sash, subtle flutter sleeves, and deep functional side pockets.',
    highlights: [
      'Soft breathable crepe lining for all-day comfort',
      'Adjustable wrap waist tie flatters every silhouette',
      'Colorfast festive jewel tones with zero bleed',
      '7-day instant size exchange available',
    ],
    variantLabel: 'Dress Color',
    variants: [
      { id: 'emerald', label: 'Peacock Emerald', swatchHex: '#059669' },
      { id: 'crimson', label: 'Ruby Crimson', swatchHex: '#e11d48' },
      { id: 'royal', label: 'Royal Sapphire', swatchHex: '#2563eb' },
      { id: 'marigold', label: 'Marigold Gold', swatchHex: '#d97706' },
    ],
    inStock: true,
    deliveryDays: 2,
    codEligible: true,
    featuredRank: 2,
    reviews: [
      {
        author: 'Sneha Rao',
        city: 'Bengaluru',
        rating: 5,
        title: 'Gorgeous jewel tone & has pockets',
        comment: 'Peacock Emerald drapes beautifully and feels airy even for outdoor events.',
        date: '07 Dec 2026',
      },
    ],
  },
  {
    id: 'el-pulse-smartwatch',
    title: 'PulseWatch Pro AMOLED GPS & Health Smartwatch',
    brand: 'SonicLab',
    category: 'electronics',
    categoryLabel: 'Electronics',
    itemType: 'watch',
    price: 5499,
    mrp: 8999,
    rating: 4.7,
    ratingCount: 4410,
    svgKind: 'smartwatch',
    tagline: '1.96" Always-On AMOLED · Bluetooth Calling · 14-Day Battery',
    description:
      'Aerospace aluminum smartwatch with dual-band GPS tracking, continuous SpO2 & heart rate monitoring, crystal-clear Bluetooth calling, and quick-release fluoroelastomer straps.',
    highlights: [
      '60Hz 1000-nit Always-On AMOLED curved sapphire-coated glass',
      '120+ sports modes with 5ATM swim waterproofing',
      '14-day typical battery life with magnetic fast charging',
      'Compatible with Android & iOS via PulseFit app',
    ],
    variantLabel: 'Strap Color',
    variants: [
      { id: 'tangerine', label: 'Tangerine Sport', swatchHex: '#ea580c' },
      { id: 'ocean', label: 'Ocean Cobalt', swatchHex: '#0284c7' },
      { id: 'berry', label: 'Berry Rose', swatchHex: '#db2777' },
      { id: 'emerald', label: 'Pine Green', swatchHex: '#059669' },
    ],
    inStock: true,
    deliveryDays: 1,
    codEligible: true,
    featuredRank: 3,
    reviews: [
      {
        author: 'Varun Nair',
        city: 'Kochi',
        rating: 5,
        title: 'Smooth screen and vibrant straps',
        comment: 'GPS locks in 5 seconds and Tangerine Sport pops nicely on the wrist.',
        date: '06 Dec 2026',
      },
    ],
  },
  {
    id: 'fa-hightop-shoes',
    title: 'ApexCourt Color-Block High-Top Street Sneakers',
    brand: 'Stryde India',
    category: 'fashion',
    categoryLabel: 'Fashion',
    itemType: 'shoes',
    price: 3799,
    mrp: 6299,
    rating: 4.8,
    ratingCount: 2890,
    svgKind: 'hightop-shoes',
    tagline: 'Full-grain leather panels · Air-cushioned court cupsole',
    description:
      'Iconic street-court high-top shoes built with tumbled leather overlays, padded ankle collar, perforated toe box, and high-grip herringbone rubber outsole.',
    highlights: [
      'Breathable perforated vamp with cushioned memory-foam footbed',
      'Stitched rubber cupsole for long-term durability',
      'Includes two sets of flat woven cotton laces',
      'Available in UK 6 to UK 11 with free size swap',
    ],
    variantLabel: 'Shoe Colorway',
    variants: [
      { id: 'crimson', label: 'Crimson Court', swatchHex: '#dc2626' },
      { id: 'cobalt', label: 'Royal Cobalt', swatchHex: '#2563eb' },
      { id: 'violet', label: 'Electric Violet', swatchHex: '#7c3aed' },
      { id: 'emerald', label: 'Emerald Mint', swatchHex: '#059669' },
    ],
    inStock: true,
    deliveryDays: 2,
    codEligible: true,
    featuredRank: 4,
    reviews: [
      {
        author: 'Aman Gill',
        city: 'Chandigarh',
        rating: 5,
        title: 'Head-turner color blocking',
        comment: 'Crimson Court leather looks rich and ankle padding is super plush.',
        date: '05 Dec 2026',
      },
    ],
  },
  {
    id: 'el-anc-headphones',
    title: 'AeroPulse Studio ANC Headphones & Titanium Watch',
    brand: 'SonicLab',
    category: 'electronics',
    categoryLabel: 'Electronics',
    itemType: 'tech',
    price: 12999,
    mrp: 19999,
    rating: 4.8,
    ratingCount: 3420,
    image: '/src/assets/images/product_electronics_headphones_1796896013160.jpg',
    tagline: '45dB adaptive noise cancellation · 42-hour battery',
    description:
      'Engineered with 40mm beryllium-coated drivers, brushed gunmetal yokes, and multipoint Bluetooth 5.4. Paired with memory-foam lambskin earcups for all-day focus.',
    highlights: [
      'Hybrid 45dB Active Noise Cancellation with Transparency Mode',
      '42 hours playback with USB-C 10-min rapid top-up (5 hrs)',
      'Dual-device seamless switching across laptop and phone',
      '2-year pan-India doorstep warranty',
    ],
    variantLabel: 'Color',
    variants: [
      { id: 'obsidian', label: 'Matte Obsidian', swatchHex: '#1e293b' },
      { id: 'cobalt', label: 'Cobalt Slate', swatchHex: '#1d4ed8' },
      { id: 'emerald', label: 'Forest Edition', swatchHex: '#047857' },
    ],
    inStock: true,
    deliveryDays: 1,
    codEligible: true,
    featuredRank: 5,
    reviews: [
      {
        author: 'Rohan Deshmukh',
        city: 'Bengaluru',
        rating: 5,
        title: 'Blocks metro noise completely',
        comment:
          'Worn on daily commutes and 6-hour coding blocks. Clamp force is balanced and vocals stay crisp.',
        date: '14 Nov 2026',
      },
    ],
  },
  {
    id: 'fa-analog-watch',
    title: 'ChronoMaster Sapphire Dress Wristwatch (40mm)',
    brand: 'Horology Co.',
    category: 'fashion',
    categoryLabel: 'Fashion',
    itemType: 'watch',
    price: 4899,
    mrp: 7999,
    rating: 4.9,
    ratingCount: 2340,
    svgKind: 'analog-watch',
    tagline: 'Sunburst dial · Sapphire crystal · Italian leather strap',
    description:
      'Precision Japanese quartz chronograph watch housed in a slim 8.5mm 316L stainless steel case with scratch-proof sapphire glass and sunray metallic dial.',
    highlights: [
      'Scratch-resistant sapphire crystal with anti-reflective coating',
      '50m water resistance with quick-release stitched leather strap',
      'Luminous Dauphine hands for effortless night legibility',
      '2-year movement warranty in velvet gift box',
    ],
    variantLabel: 'Dial & Strap',
    variants: [
      { id: 'navy-gold', label: 'Royal Navy Dial', swatchHex: '#1d4ed8' },
      { id: 'emerald-tan', label: 'Emerald Sunburst', swatchHex: '#047857' },
      { id: 'burgundy', label: 'Burgundy & Rose', swatchHex: '#be123c' },
      { id: 'amber-slate', label: 'Champagne Gold', swatchHex: '#d97706' },
    ],
    inStock: true,
    deliveryDays: 1,
    codEligible: true,
    featuredRank: 6,
    reviews: [
      {
        author: 'Pranav Mehta',
        city: 'Mumbai',
        rating: 5,
        title: 'Looks like a luxury Swiss timepiece',
        comment: 'The Emerald Sunburst dial catches light cleanly and wears slim under cuffs.',
        date: '04 Dec 2026',
      },
    ],
  },
  {
    id: 'el-flagship-phone',
    title: 'Pixelis Ultra 5G Telephoto Camera Mobile (512GB)',
    brand: 'Pixelis Mobile',
    category: 'electronics',
    categoryLabel: 'Electronics',
    itemType: 'mobile',
    price: 49999,
    mrp: 59999,
    rating: 4.9,
    ratingCount: 3890,
    svgKind: 'flagship-phone',
    tagline: '5x Periscope Zoom · Snapdragon Flagship · IP68 Ceramic',
    description:
      'Pro-grade camera smartphone with 1-inch main sensor, 5x optical periscope telephoto lens, LTPO 1-120Hz display, and wireless reverse charging.',
    highlights: [
      '6.8-inch LTPO AMOLED with ultrasonic under-display fingerprint',
      '50MP 1-inch sensor + 50MP 5x periscope portrait telephoto',
      '16GB LPDDR5X RAM + 512GB UFS 4.0 storage',
      'IP68 dust & water resistance with matte ceramic back',
    ],
    variantLabel: 'Finish Color',
    variants: [
      { id: 'coral', label: 'Coral Sunset', swatchHex: '#e11d48' },
      { id: 'jade', label: 'Celadon Jade', swatchHex: '#0d9488' },
      { id: 'sapphire', label: 'Deep Sapphire', swatchHex: '#1e40af' },
      { id: 'obsidian', label: 'Ceramic Onyx', swatchHex: '#1e293b' },
    ],
    inStock: true,
    deliveryDays: 1,
    codEligible: false,
    featuredRank: 7,
    reviews: [
      {
        author: 'Aditi Rao',
        city: 'Pune',
        rating: 5,
        title: 'DSLR-level portraits in pocket',
        comment: 'Coral Sunset ceramic back never picks up smudges and 5x zoom is razor sharp.',
        date: '09 Dec 2026',
      },
    ],
  },
  {
    id: 'fa-party-dress',
    title: 'Fluted Georgette Tiered Evening & Brunch Dress',
    brand: 'Vastra Craft',
    category: 'fashion',
    categoryLabel: 'Fashion',
    itemType: 'dress',
    price: 2199,
    mrp: 3799,
    rating: 4.7,
    ratingCount: 1960,
    svgKind: 'party-dress',
    tagline: 'Featherlight georgette · Smocked bodice · Flowing hem',
    description:
      'Vibrant tiered maxi-midi dress with stretchy smocked bodice, square neckline, and airy flared skirt tailored for festive evenings, vacations, and brunches.',
    highlights: [
      'Elasticated smocked bodice adapts comfortably',
      'Fully lined non-sheer breathable cotton voile interior',
      'Wrinkle-resistant travel-friendly georgette fabric',
      'Machine washable delicate cycle',
    ],
    variantLabel: 'Color',
    variants: [
      { id: 'magenta', label: 'Fuchsia Berry', swatchHex: '#db2777' },
      { id: 'coral', label: 'Tangerine Coral', swatchHex: '#ea580c' },
      { id: 'violet', label: 'Orchid Violet', swatchHex: '#7c3aed' },
      { id: 'teal', label: 'Lagoon Teal', swatchHex: '#0d9488' },
    ],
    inStock: true,
    deliveryDays: 2,
    codEligible: true,
    featuredRank: 8,
    reviews: [
      {
        author: 'Nisha Kapoor',
        city: 'Jaipur',
        rating: 5,
        title: 'Bright color & zero wrinkles in suitcase',
        comment: 'Wore Fuchsia Berry straight out of my bag on a Goa trip. Flattering fit!',
        date: '03 Dec 2026',
      },
    ],
  },
  {
    id: 'fa-casual-shoes',
    title: 'UrbanWalk Hand-Stitched Suede Loafers & Slip-On Shoes',
    brand: 'Atelier Hind',
    category: 'fashion',
    categoryLabel: 'Fashion',
    itemType: 'shoes',
    price: 2999,
    mrp: 4999,
    rating: 4.7,
    ratingCount: 1750,
    svgKind: 'casual-shoes',
    tagline: 'Water-repellent split suede · Flexible driver sole',
    description:
      'Versatile moccasin-stitched suede loafers featuring cushioned leather arch support and ultra-flexible rubber pods built for smart-casual office and weekend wear.',
    highlights: [
      'Scotchgard-treated suede repels light splashes and dust',
      'Breathable vegetable-tanned leather lining prevents odor',
      'Ultra-flexible anti-slip rubber lug outsole',
      'Zero break-in time with padded heel collar',
    ],
    variantLabel: 'Suede Color',
    variants: [
      { id: 'camel', label: 'Saddle Tan', swatchHex: '#b45309' },
      { id: 'navy', label: 'Midnight Navy', swatchHex: '#1e3a8a' },
      { id: 'burgundy', label: 'Oxblood Red', swatchHex: '#9f1239' },
      { id: 'olive', label: 'Moss Olive', swatchHex: '#3f6212' },
    ],
    inStock: true,
    deliveryDays: 2,
    codEligible: true,
    featuredRank: 9,
    reviews: [
      {
        author: 'Deepak Khanna',
        city: 'New Delhi',
        rating: 5,
        title: 'Comfortable for 10-hour workdays',
        comment: 'Saddle Tan suede pairs cleanly with both chinos and denim.',
        date: '02 Dec 2026',
      },
    ],
  },
  {
    id: 'fa-linen-ensemble',
    title: 'Tailored Herringbone Overshirt & Court Leather Sneakers',
    brand: 'Aurelia Loom',
    category: 'fashion',
    categoryLabel: 'Fashion',
    itemType: 'dress',
    price: 4299,
    mrp: 6999,
    rating: 4.7,
    ratingCount: 1890,
    image: '/src/assets/images/product_fashion_ensemble_1796896014446.jpg',
    tagline: '100% organic combed cotton · Full-grain calfskin low-tops',
    description:
      'A refined capsule pairing: breathable 260 GSM herringbone twill overshirt with corozo nut buttons, styled alongside minimalist cupsole court sneakers.',
    highlights: [
      'Pre-washed 260 GSM breathable cotton herringbone weave',
      'Full-grain leather upper with cushioned OrthoLite insole',
      'Relaxed tailored drape suited for Indian summers and layering',
      '7-day size exchange with zero-cost doorstep pickup',
    ],
    variantLabel: 'Colorway',
    variants: [
      { id: 'sandstone', label: 'Warm Sand · M', swatchHex: '#d6c3a5' },
      { id: 'olive', label: 'Field Olive · L', swatchHex: '#4d7c0f' },
      { id: 'charcoal', label: 'Charcoal Ink · XL', swatchHex: '#334155' },
    ],
    inStock: true,
    deliveryDays: 2,
    codEligible: true,
    featuredRank: 10,
    reviews: [
      {
        author: 'Kabir Malhotra',
        city: 'New Delhi',
        rating: 5,
        title: 'Cleanest everyday capsule fit',
        comment: 'Fabric has proper structure without feeling stiff, and the sneakers broke in on day one.',
        date: '29 Nov 2026',
      },
    ],
  },
  {
    id: 'be-vitamin-c-kit',
    title: 'Clinical 15% Vitamin C Serum & Restorative Barrier Trio',
    brand: 'Lumina Botanics',
    category: 'beauty',
    categoryLabel: 'Beauty',
    itemType: 'beauty',
    price: 1849,
    mrp: 2650,
    rating: 4.9,
    ratingCount: 4180,
    image: '/src/assets/images/product_beauty_skincare_1796896013966.jpg',
    tagline: 'L-Ascorbic + Ferulic · Ceramide cream & rose-aloe mist',
    description:
      'Dermatologist-tested morning brightening ritual combining stabilized 15% L-Ascorbic Acid in UV-shielded amber glass, jasmine-ceramide moisture lock, and steam-distilled facial mist.',
    highlights: [
      'Fragrance-free, non-comedogenic, pH 3.5 stabilized formula',
      'Visibly evens tone and boosts barrier hydration within 14 days',
      'Cruelty-free, paraben-free, sealed batch freshness code',
      'Includes 30ml Serum, 50ml Cream, and 100ml Botanical Mist',
    ],
    variantLabel: 'Edition',
    variants: [
      { id: 'amber-rose', label: 'Amber Rose Mist', swatchHex: '#d97706' },
      { id: 'neroli', label: 'Golden Neroli', swatchHex: '#f59e0b' },
      { id: 'chamomile', label: 'Calm Chamomile', swatchHex: '#84cc16' },
    ],
    inStock: true,
    deliveryDays: 1,
    codEligible: true,
    featuredRank: 11,
    reviews: [
      {
        author: 'Meera Iyer',
        city: 'Chennai',
        rating: 5,
        title: 'Zero stickiness in humid weather',
        comment: 'Absorbs in seconds under sunscreen and completely faded my post-acne marks in three weeks.',
        date: '05 Dec 2026',
      },
    ],
  },
  {
    id: 'ho-espresso-bar',
    title: 'Barista Pro Stainless Espresso Machine (15-Bar PID)',
    brand: 'Lumina Home',
    category: 'home',
    categoryLabel: 'Home Use',
    itemType: 'home',
    price: 21490,
    mrp: 28990,
    rating: 4.8,
    ratingCount: 940,
    image: '/src/assets/images/product_home_espresso_1796896013998.jpg',
    tagline: '58mm walnut portafilter · PID temperature stability',
    description:
      'Compact brushed 304 stainless steel espresso station featuring commercial 58mm walnut portafilter, analog pressure gauge, and micro-foam steam wand for cafe-grade flat whites at home.',
    highlights: [
      '15-bar Italian ULKA pump with digital PID thermal control',
      'Commercial 58mm stainless & walnut-handle portafilter',
      '360-degree articulated cool-touch steam wand for silky milk',
      'Includes double-wall ceramic cup, tamper, and steel pitcher',
    ],
    variantLabel: 'Finish',
    variants: [
      { id: 'steel', label: 'Brushed Steel', swatchHex: '#94a3b8' },
      { id: 'matte-black', label: 'Matte Graphite', swatchHex: '#1e293b' },
      { id: 'copper', label: 'Warm Copper Trim', swatchHex: '#b45309' },
    ],
    inStock: true,
    deliveryDays: 2,
    codEligible: true,
    featuredRank: 12,
    reviews: [
      {
        author: 'Siddharth Nair',
        city: 'Mumbai',
        rating: 5,
        title: 'Cafe-grade crema every morning',
        comment: 'Heats up in under 45 seconds and the pressure gauge helps dial in Indian single-estate roasts.',
        date: '19 Nov 2026',
      },
    ],
  },
  {
    id: 'el-slimbook-pro',
    title: 'SlimBook Air 14" M-Series Ultrabook & Tactile Keyboard',
    brand: 'Vertex Compute',
    category: 'electronics',
    categoryLabel: 'Electronics',
    itemType: 'tech',
    price: 68990,
    mrp: 84990,
    rating: 4.9,
    ratingCount: 2150,
    image: '/src/assets/images/product_electronics_ultrabook_1796896013197.jpg',
    tagline: '16GB unified RAM · 512GB NVMe · 2.8K anti-glare OLED',
    description:
      'CNC-milled unibody aluminum laptop weighing just 1.18 kg, bundled with a hot-swappable 65% low-profile wireless mechanical keyboard for effortless desk ergonomics.',
    highlights: [
      '14-inch 2.8K 120Hz OLED display (100% DCI-P3, 500 nits)',
      '18-hour real-world battery with silent fanless architecture',
      'Dual Thunderbolt 4 ports, HDMI 2.1, and MagCharge 65W adapter',
      '1-year accidental damage protection included',
    ],
    variantLabel: 'Chassis Color',
    variants: [
      { id: 'silver', label: 'Anodized Silver · 16GB', swatchHex: '#cbd5e1' },
      { id: 'space-gray', label: 'Space Slate · 24GB', swatchHex: '#475569' },
      { id: 'midnight', label: 'Midnight Blue · 24GB', swatchHex: '#1e3a8a' },
    ],
    inStock: true,
    deliveryDays: 1,
    codEligible: false,
    featuredRank: 13,
    reviews: [
      {
        author: 'Vikramaditya Rao',
        city: 'Hyderabad',
        rating: 5,
        title: 'Silent, bright, and razor sharp',
        comment: 'The 120Hz OLED text clarity is phenomenal and the bundled mechanical keyboard saved me an extra purchase.',
        date: '01 Dec 2026',
      },
    ],
  },
  {
    id: 'fa-knit-sneakers',
    title: 'AeroKnit Breathable Cloud Sole Running Shoes',
    brand: 'Stryde India',
    category: 'fashion',
    categoryLabel: 'Fashion',
    itemType: 'shoes',
    price: 3299,
    mrp: 5499,
    rating: 4.6,
    ratingCount: 2040,
    svgKind: 'knit-sneakers',
    tagline: '3D engineered mesh upper · Dual-density EVA midsole',
    description:
      'Featherweight 240g daily runners built with breathable single-piece knit upper, heel stability counter, and high-rebound foam tuned for Indian city pavements.',
    highlights: [
      'Moisture-wicking 3D knit upper prevents heat build-up',
      'Dual-density nitrogen-infused EVA cushioning',
      'High-abrasion carbon rubber outsole grip',
      'Machine-washable removable Ortholite sockliner',
    ],
    variantLabel: 'Colorway',
    variants: [
      { id: 'cobalt', label: 'Cobalt Velocity', swatchHex: '#2563eb' },
      { id: 'terracotta', label: 'Sienna Rust', swatchHex: '#ea580c' },
      { id: 'emerald', label: 'Pine Moss', swatchHex: '#047857' },
      { id: 'magenta', label: 'Neon Berry', swatchHex: '#db2777' },
    ],
    inStock: true,
    deliveryDays: 2,
    codEligible: true,
    featuredRank: 14,
    reviews: [
      {
        author: 'Nikhil Rao',
        city: 'Bengaluru',
        rating: 5,
        title: 'Zero heel slip on 8km runs',
        comment: 'Super airy upper and the Sienna Rust colorway looks sharp with chinos too.',
        date: '04 Dec 2026',
      },
    ],
  },
  {
    id: 'fa-handloom-kurta',
    title: 'Indigo Handloom Linen Kurta & Mandarin Tunic',
    brand: 'Vastra Craft',
    category: 'fashion',
    categoryLabel: 'Fashion',
    itemType: 'dress',
    price: 1999,
    mrp: 3499,
    rating: 4.7,
    ratingCount: 2740,
    svgKind: 'linen-kurta',
    tagline: 'Pure Bhagalpuri linen-cotton · French seams',
    description:
      'Artisan-woven breathable linen kurta tailored with hidden side-seam pockets, mother-of-pearl placket buttons, and crisp collar architecture for festive and workwear versatility.',
    highlights: [
      'Hand-loomed 60% European flax linen, 40% organic cotton',
      'Fade-resistant natural indigo and mineral dye finish',
      'Reinforced French seams for zero skin irritation',
      'Machine washable gentle cycle',
    ],
    variantLabel: 'Color',
    variants: [
      { id: 'indigo', label: 'Royal Indigo', swatchHex: '#1e3a8a' },
      { id: 'ochre', label: 'Saffron Ochre', swatchHex: '#d97706' },
      { id: 'sage', label: 'Eucalyptus Sage', swatchHex: '#15803d' },
      { id: 'crimson', label: 'Terracotta Crimson', swatchHex: '#be123c' },
    ],
    inStock: true,
    deliveryDays: 2,
    codEligible: true,
    featuredRank: 15,
    reviews: [
      {
        author: 'Arjun Verma',
        city: 'Jaipur',
        rating: 5,
        title: 'Breathes effortlessly in heat',
        comment: 'Stitching is clean and the collar holds shape all day without starch.',
        date: '11 Nov 2026',
      },
    ],
  },
  {
    id: 'be-velvet-fragrance',
    title: 'Sandalwood & Vetiver Eau de Parfum + Matte Lip Duo',
    brand: 'Kaya Atelier',
    category: 'beauty',
    categoryLabel: 'Beauty',
    itemType: 'beauty',
    price: 2299,
    mrp: 3200,
    rating: 4.8,
    ratingCount: 1640,
    svgKind: 'lip-fragrance',
    tagline: '22% perfume oil concentration · Shea-peptide lip tint',
    description:
      'Long-wear woody-floral EDP crafted with Mysore sandalwood, Haitian vetiver, and bergamot zest, paired with a transfer-proof blurred matte lip crayon enriched with squalane.',
    highlights: [
      '10-hour skin longevity with subtle warm projection',
      'Weightless matte lip formula with zero feathering',
      'Dermatologically tested and IFRA-certified aromatics',
      'Gift-ready embossed magnetic presentation box',
    ],
    variantLabel: 'Lip Shade',
    variants: [
      { id: 'rosewood', label: 'Muted Rosewood', swatchHex: '#e11d48' },
      { id: 'terracotta', label: 'Spiced Terracotta', swatchHex: '#ea580c' },
      { id: 'plum', label: 'Velvet Plum', swatchHex: '#9333ea' },
      { id: 'chai', label: 'Warm Chai Nude', swatchHex: '#b45309' },
    ],
    inStock: true,
    deliveryDays: 1,
    codEligible: true,
    featuredRank: 16,
    reviews: [
      {
        author: 'Divya Sharma',
        city: 'Chandigarh',
        rating: 5,
        title: 'Sophisticated non-cloying scent',
        comment: 'The sandalwood dry-down lasts till evening and the lip shade suits Indian warm undertones.',
        date: '27 Nov 2026',
      },
    ],
  },
  {
    id: 'ho-dutch-oven',
    title: 'Enameled Cast-Iron Cocotte Dutch Oven (4.5 Litre)',
    brand: 'Hearth & Forge',
    category: 'home',
    categoryLabel: 'Home Use',
    itemType: 'home',
    price: 3899,
    mrp: 5999,
    rating: 4.9,
    ratingCount: 1470,
    svgKind: 'dutch-oven',
    tagline: '3-layer vitrified porcelain glaze · Induction & oven safe',
    description:
      'Heavy-gauge sand-cast iron pot with self-basting condensation lid spikes, ideal for slow-simmered biryanis, curries, sourdough loaves, and one-pot roasts.',
    highlights: [
      'Even heat retention across gas, induction, and 260°C ovens',
      'Lead-free and PFOA-free satin cream interior enamel',
      'Wide ergonomic loop handles for secure oven-mitt grip',
      'Lifetime casting warranty',
    ],
    variantLabel: 'Glaze Color',
    variants: [
      { id: 'cobalt', label: 'Cobalt Blue', swatchHex: '#2563eb' },
      { id: 'sage', label: 'Eucalyptus Sage', swatchHex: '#15803d' },
      { id: 'crimson', label: 'Cinnabar Red', swatchHex: '#dc2626' },
      { id: 'mustard', label: 'Saffron Ochre', swatchHex: '#d97706' },
    ],
    inStock: true,
    deliveryDays: 2,
    codEligible: true,
    featuredRank: 17,
    reviews: [
      {
        author: 'Shruti Chatterjee',
        city: 'Kolkata',
        rating: 5,
        title: 'Unmatched heat retention for dum cooking',
        comment: 'Cleans up effortlessly and goes straight from stove to dining table.',
        date: '22 Nov 2026',
      },
    ],
  },
  {
    id: 'el-anc-earbuds',
    title: 'PulseBuds Pro Spatial ANC Earbuds & MagCharge Case',
    brand: 'SonicLab',
    category: 'electronics',
    categoryLabel: 'Electronics',
    itemType: 'tech',
    price: 3999,
    mrp: 6999,
    rating: 4.7,
    ratingCount: 5280,
    svgKind: 'anc-earbuds',
    tagline: '11mm planar drivers · 38-hour total case runtime',
    description:
      'Pocket-sized aluminum-hinged charging pebble housing IP55 sweatproof earbuds with 42dB adaptive noise isolation and 6-mic wind-cut call clarity.',
    highlights: [
      '42dB Adaptive Hybrid ANC with 3 transparency levels',
      'LDAC Hi-Res Wireless audio + 45ms low-latency gaming mode',
      'Qi wireless + USB-C charging (10 mins = 4 hrs playback)',
      'IP55 dust and sweat resistance for gym & monsoon commutes',
    ],
    variantLabel: 'Color',
    variants: [
      { id: 'teal', label: 'Nordic Teal', swatchHex: '#0d9488' },
      { id: 'cobalt', label: 'Electric Blue', swatchHex: '#2563eb' },
      { id: 'amber', label: 'Champagne Gold', swatchHex: '#d97706' },
      { id: 'rose', label: 'Coral Pink', swatchHex: '#e11d48' },
    ],
    inStock: true,
    deliveryDays: 1,
    codEligible: true,
    featuredRank: 18,
    reviews: [
      {
        author: 'Rhea Sen',
        city: 'Kolkata',
        rating: 5,
        title: 'Clear calls even on windy streets',
        comment: 'Pocket case feels jewel-like in Nordic Teal and multipoint switch never drops.',
        date: '07 Dec 2026',
      },
    ],
  },
  {
    id: 'el-qled-frame-tv',
    title: 'VisionFrame 55" 4K QLED Smart TV with Dolby Soundbar',
    brand: 'Kinetix Display',
    category: 'electronics',
    categoryLabel: 'Electronics',
    itemType: 'tech',
    price: 41990,
    mrp: 62990,
    rating: 4.6,
    ratingCount: 1580,
    svgKind: 'smart-tv',
    tagline: '120Hz HDR10+ Matte Panel · 120W Wireless Subwoofer',
    description:
      'Anti-reflection 4K Quantum Dot television engineered for sunlit living rooms, paired with a brushed aluminum Dolby Atmos soundbar for theater-grade acoustics.',
    highlights: [
      'Zero-glare 55-inch QLED 4K panel with local dimming zones',
      'HDMI 2.1 eARC, ALLM & VRR for next-gen console gaming',
      'Free wall-mount installation within 24 hours of delivery',
      '3-year comprehensive panel warranty',
    ],
    variantLabel: 'Bezel Finish',
    variants: [
      { id: 'cobalt-slate', label: 'Midnight Sapphire', swatchHex: '#1e3a8a' },
      { id: 'walnut', label: 'Teak Frame', swatchHex: '#92400e' },
      { id: 'emerald', label: 'Emerald Studio', swatchHex: '#065f46' },
    ],
    inStock: true,
    deliveryDays: 3,
    codEligible: false,
    featuredRank: 19,
    reviews: [
      {
        author: 'Priya Kulkarni',
        city: 'Pune',
        rating: 5,
        title: 'Zero window glare even at noon',
        comment: 'Installation team arrived the same evening. Blacks are deep and dialogue clarity is great.',
        date: '24 Nov 2026',
      },
    ],
  },
  {
    id: 'fa-leather-tote',
    title: 'Architectural Full-Grain Leather Work Tote (15" Laptop)',
    brand: 'Atelier Hind',
    category: 'fashion',
    categoryLabel: 'Fashion',
    itemType: 'dress',
    price: 5499,
    mrp: 8499,
    rating: 4.8,
    ratingCount: 1120,
    svgKind: 'leather-tote',
    tagline: 'Vegetable-tanned leather · Padded tech sleeve',
    description:
      'Structured everyday carryall handcrafted from drum-dyed vegetable-tanned leather with solid brass hardware, magnetic top closure, and dedicated 15-inch padded laptop bay.',
    highlights: [
      'Water-resistant full-grain leather that develops rich patina',
      'Fits 15-inch laptop, charger pouch, bottle, and notebook',
      'YKK solid brass zipper pocket and key leash inside',
      'Includes cotton dust bag and 1-year stitch warranty',
    ],
    variantLabel: 'Leather Shade',
    variants: [
      { id: 'cognac', label: 'Saddle Cognac', swatchHex: '#b45309' },
      { id: 'burgundy', label: 'Oxblood Wine', swatchHex: '#9f1239' },
      { id: 'olive', label: 'Forest Olive', swatchHex: '#15803d' },
      { id: 'navy', label: 'Royal Navy', swatchHex: '#1e3a8a' },
    ],
    inStock: true,
    deliveryDays: 2,
    codEligible: true,
    featuredRank: 20,
    reviews: [
      {
        author: 'Neha Kapoor',
        city: 'Gurugram',
        rating: 5,
        title: 'Stands upright on its own',
        comment: 'Finally a work tote with real internal structure and comfortable shoulder drop.',
        date: '03 Dec 2026',
      },
    ],
  },
  {
    id: 'be-sunscreen-guasha',
    title: 'DewShield SPF 50+ Invisible Fluid & Rose Quartz Sculptor',
    brand: 'Lumina Botanics',
    category: 'beauty',
    categoryLabel: 'Beauty',
    itemType: 'beauty',
    price: 899,
    mrp: 1399,
    rating: 4.8,
    ratingCount: 3670,
    svgKind: 'sunscreen-guasha',
    tagline: 'PA++++ broad spectrum · Zero white cast · Cooling stone',
    description:
      'Ultralight water-gel SPF 50+ PA++++ sunscreen formulated with centella asiatica and niacinamide for zero white cast on deeper skin tones, bundled with a natural quartz facial sculptor.',
    highlights: [
      'Zero white cast, zero eye sting, matte-dewy finish',
      'New-gen UV filters Tinosorb S & Uvinul A Plus',
      'Sweat and humidity resistant for 80 minutes',
      'Includes genuine carved stone lymphatic facial tool',
    ],
    variantLabel: 'Tint & Stone',
    variants: [
      { id: 'rose', label: 'Rose Quartz', swatchHex: '#e11d48' },
      { id: 'jade', label: 'Nephrite Jade', swatchHex: '#059669' },
      { id: 'amber', label: 'Honey Amber', swatchHex: '#d97706' },
      { id: 'amethyst', label: 'Violet Amethyst', swatchHex: '#7c3aed' },
    ],
    inStock: true,
    deliveryDays: 1,
    codEligible: true,
    featuredRank: 21,
    reviews: [
      {
        author: 'Sana Qureshi',
        city: 'Lucknow',
        rating: 5,
        title: 'Finally a sunscreen with zero grey cast',
        comment: 'Feels like a weightless serum and sits smoothly under makeup.',
        date: '05 Dec 2026',
      },
    ],
  },
  {
    id: 'be-retinol-repair',
    title: 'Encapsulated 0.5% Retinol & Peptide Overnight Repair Balm',
    brand: 'DermaPure Lab',
    category: 'beauty',
    categoryLabel: 'Beauty',
    itemType: 'beauty',
    price: 1199,
    mrp: 1699,
    rating: 4.7,
    ratingCount: 2290,
    svgKind: 'night-cream',
    tagline: 'Slow-release retinol · 5-ceramide barrier cushion',
    description:
      'Time-released micro-encapsulated retinol suspended in a soothing oat-ceramide emulsion to refine fine texture overnight without redness or flaking.',
    highlights: [
      'Time-released 0.5% retinol minimizes irritation',
      'Fortified with Copper Tripeptide-1 and 2% Niacinamide',
      'Airless pump preserves potency from light and oxygen',
      'Clinical 8-week firmness and texture validation',
    ],
    variantLabel: 'Formula Focus',
    variants: [
      { id: 'peptide-plum', label: 'Firming Peptide', swatchHex: '#7c3aed' },
      { id: 'bakuchiol-teal', label: 'Gentle Bakuchiol', swatchHex: '#0d9488' },
      { id: 'ceramide-rose', label: 'Rose Ceramide', swatchHex: '#e11d48' },
    ],
    inStock: true,
    deliveryDays: 1,
    codEligible: true,
    featuredRank: 22,
    reviews: [
      {
        author: 'Tanvi Joshi',
        city: 'Ahmedabad',
        rating: 5,
        title: 'Gentle enough for first-time retinol',
        comment: 'No peeling at all and skin looks noticeably smoother every morning.',
        date: '06 Dec 2026',
      },
    ],
  },
  {
    id: 'ho-hepa-purifier',
    title: 'PureAir H13 True HEPA Smart Air Purifier (550 sq. ft.)',
    brand: 'BreatheWell',
    category: 'home',
    categoryLabel: 'Home Use',
    itemType: 'home',
    price: 9499,
    mrp: 14999,
    rating: 4.8,
    ratingCount: 3110,
    svgKind: 'air-purifier',
    tagline: '99.97% PM2.5 capture · Whisper-quiet 22dB sleep mode',
    description:
      '360-degree cylindrical medical-grade H13 HEPA & activated carbon purifier engineered for Indian urban AQI spikes, with real-time laser PM2.5 readout and auto-fan curve.',
    highlights: [
      'Captures 99.97% of PM2.5, dust, pollen, and cooking VOCs',
      'CADR 380 m3/hr purifies a standard bedroom in 11 minutes',
      'Washable pre-filter extends core HEPA life up to 14 months',
      'App and voice scheduling with filter replacement alerts',
    ],
    variantLabel: 'Finish',
    variants: [
      { id: 'sage', label: 'Mineral Sage', swatchHex: '#059669' },
      { id: 'cobalt', label: 'Cobalt Air', swatchHex: '#2563eb' },
      { id: 'chalk', label: 'Glacier Chalk', swatchHex: '#e2e8f0' },
    ],
    inStock: true,
    deliveryDays: 1,
    codEligible: true,
    featuredRank: 23,
    reviews: [
      {
        author: 'Gaurav Bhatia',
        city: 'Noida',
        rating: 5,
        title: 'Drops indoor AQI from 280 to 18 in 20 mins',
        comment: 'Sleep mode is practically silent and replacement filters are reasonably priced.',
        date: '08 Dec 2026',
      },
    ],
  },
  {
    id: 'ho-brass-lamp',
    title: 'Solstice Opal Glass & Brushed Metal Bedside Table Lamp',
    brand: 'Atelier Lumiere',
    category: 'home',
    categoryLabel: 'Home Use',
    itemType: 'home',
    price: 2899,
    mrp: 4499,
    rating: 4.8,
    ratingCount: 1210,
    svgKind: 'brass-lamp',
    tagline: 'Hand-blown frosted opal dome · 3-step touch dimmer',
    description:
      'Sculptural architectural table lamp combining a weighted powder-coated or brushed brass pedestal with a hand-blown matte opal glass diffuser and warm 2700K LED bulb.',
    highlights: [
      '3-stage touch dimming (20% nightglow, 60% reading, 100% ambient)',
      'Glare-free mouth-blown satin opal glass dome',
      'Braided textile power cord with Indian 2-pin plug',
      'Includes 7W warm-white energy-saving E27 LED bulb',
    ],
    variantLabel: 'Pedestal Finish',
    variants: [
      { id: 'brass', label: 'Brushed Brass', swatchHex: '#d97706' },
      { id: 'forest', label: 'Deep Emerald', swatchHex: '#047857' },
      { id: 'cobalt', label: 'Prussian Blue', swatchHex: '#1d4ed8' },
      { id: 'crimson', label: 'Terracotta Berry', swatchHex: '#be123c' },
    ],
    inStock: true,
    deliveryDays: 2,
    codEligible: true,
    featuredRank: 24,
    reviews: [
      {
        author: 'Devika Menon',
        city: 'Kochi',
        rating: 5,
        title: 'Transforms bedroom lighting instantly',
        comment: 'Heavy weighted base feels bespoke and the warm opal glow is easy on the eyes.',
        date: '03 Dec 2026',
      },
    ],
  },
];

export const PROMO_CODES: Record<string, { discountPct: number; label: string }> = {
  WELCOME10: { discountPct: 10, label: '10% Instant Welcome Offer' },
  KART15: { discountPct: 15, label: '15% Festive Electronics & Home Offer' },
};

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getDiscountPercent(price: number, mrp: number): number {
  if (mrp <= price) return 0;
  return Math.round(((mrp - price) / mrp) * 100);
}

export function estimateDeliveryByPincode(pincode: string, baseDays: number): {
  valid: boolean;
  cityHint: string;
  etaText: string;
  codAvailable: boolean;
} {
  const clean = pincode.trim();
  if (!/^[1-9][0-9]{5}$/.test(clean)) {
    return {
      valid: false,
      cityHint: '',
      etaText: 'Enter a valid 6-digit Indian pincode (e.g. 560001)',
      codAvailable: false,
    };
  }

  const firstDigit = clean[0];
  let cityHint = 'Pan-India Express Hub';
  let extraDay = 1;

  if (clean.startsWith('56')) {
    cityHint = 'Bengaluru Metro Hub';
    extraDay = 0;
  } else if (clean.startsWith('40')) {
    cityHint = 'Mumbai Metro Hub';
    extraDay = 0;
  } else if (clean.startsWith('11')) {
    cityHint = 'Delhi NCR Hub';
    extraDay = 0;
  } else if (clean.startsWith('50')) {
    cityHint = 'Hyderabad Metro Hub';
    extraDay = 0;
  } else if (clean.startsWith('60')) {
    cityHint = 'Chennai Metro Hub';
    extraDay = 0;
  } else if (clean.startsWith('70')) {
    cityHint = 'Kolkata Metro Hub';
    extraDay = 0;
  } else if (clean.startsWith('41')) {
    cityHint = 'Pune Regional Hub';
    extraDay = 0;
  } else if (firstDigit === '1' || firstDigit === '2' || firstDigit === '3') {
    cityHint = 'North & West Express Zone';
    extraDay = 1;
  } else if (firstDigit === '7' || firstDigit === '8') {
    cityHint = 'East Express Zone';
    extraDay = 2;
  }

  const totalDays = Math.max(1, baseDays + extraDay);
  const etaDate = new Date();
  etaDate.setDate(etaDate.getDate() + totalDays);
  const formatted = etaDate.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });

  return {
    valid: true,
    cityHint,
    etaText: `Free express delivery by ${formatted}`,
    codAvailable: true,
  };
}
