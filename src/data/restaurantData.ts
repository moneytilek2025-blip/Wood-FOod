export type MenuCategory =
  | 'All Dishes'
  | 'Breakfast'
  | 'Starters'
  | 'Main Courses'
  | 'Burgers'
  | 'Pasta'
  | 'Asian Food'
  | 'Desserts'
  | 'Drinks';

export interface DishItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'All Dishes'>;
  cuisine: string;
  shortDescription: string;
  detailNote: string;
  price: number;
  image?: string;
  imagePosition?: string;
  featured?: boolean;
  signatureTag?: string;
  dietary?: string;
  prepTime?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  objectPosition: string;
  spanClass: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  role: string;
  rating: number;
  quote: string;
  dishOrdered: string;
}

export const RESTAURANT_IMAGES = {
  heroSteak: '/src/assets/images/hero_steak_flame_1798525215851.jpg',
  creamyPasta: '/src/assets/images/dish_creamy_pasta_1798525215840.jpg',
  gourmetBurger: '/src/assets/images/dish_gourmet_burger_1798525215699.jpg',
  asianWok: '/src/assets/images/dish_asian_wok_1798525216550.jpg',
  sushiPlatter: '/src/assets/images/dish_sushi_platter_1798525218489.jpg',
  interior: '/src/assets/images/restaurant_interior_wood_1798525218432.jpg',
} as const;

export const MENU_CATEGORIES: MenuCategory[] = [
  'All Dishes',
  'Breakfast',
  'Starters',
  'Main Courses',
  'Burgers',
  'Pasta',
  'Asian Food',
  'Desserts',
  'Drinks',
];

export const SIGNATURE_DISHES: DishItem[] = [
  {
    id: 'sig-beef-steak',
    name: 'Premium Beef Steak',
    category: 'Main Courses',
    cuisine: 'American Grill',
    shortDescription: 'Dry-aged bone-in tomahawk seared over white oak with herb garlic butter.',
    detailNote: '28-day dry-aged prime cut finished with charred rosemary, roasted shallots, and flaky Maldon sea salt.',
    price: 48.0,
    image: RESTAURANT_IMAGES.heroSteak,
    imagePosition: '68% 52%',
    featured: true,
    signatureTag: 'Chef Signature',
    prepTime: '22 min',
  },
  {
    id: 'sig-creamy-pasta',
    name: 'Italian Creamy Pasta',
    category: 'Pasta',
    cuisine: 'European',
    shortDescription: 'Hand-rolled tagliatelle folded in aged Parmigiano cream and black truffle.',
    detailNote: 'Fresh egg ribbon pasta finished tableside with shaved winter truffle, cracked Tellicherry pepper, and micro basil.',
    price: 29.0,
    image: RESTAURANT_IMAGES.creamyPasta,
    imagePosition: '50% 50%',
    featured: true,
    signatureTag: 'House Classic',
    dietary: 'Vegetarian',
    prepTime: '16 min',
  },
  {
    id: 'sig-gourmet-burger',
    name: 'Signature Gourmet Burger',
    category: 'Burgers',
    cuisine: 'American',
    shortDescription: 'Charcoal-seared wagyu patty, aged cheddar, onion jam, and truffle aioli.',
    detailNote: 'Served inside a toasted sesame brioche crown with crisp wild arugula and slow-caramelized sweet shallots.',
    price: 24.5,
    image: RESTAURANT_IMAGES.gourmetBurger,
    imagePosition: '50% 52%',
    featured: true,
    signatureTag: 'Most Ordered',
    prepTime: '18 min',
  },
  {
    id: 'sig-asian-wok',
    name: 'Asian Wok Noodles',
    category: 'Asian Food',
    cuisine: 'Pan-Asian',
    shortDescription: 'Flame-tossed egg noodles with seared beef strips, charred peppers, and sesame.',
    detailNote: 'High-heat carbon wok glaze built on aged soy, toasted sesame oil, scallions, and crisp red chili threads.',
    price: 26.0,
    image: RESTAURANT_IMAGES.asianWok,
    imagePosition: '50% 56%',
    featured: true,
    signatureTag: 'Wok Flame',
    prepTime: '14 min',
  },
  {
    id: 'sig-sushi-selection',
    name: 'Japanese Sushi Selection',
    category: 'Asian Food',
    cuisine: 'Japanese',
    shortDescription: 'Chef omakase slab of toro nigiri, torched salmon aburi, and caviar maki.',
    detailNote: 'Lightly brushed with house-aged nikiri glaze and served with freshly grated wasabi stem and pickled ginger.',
    price: 42.0,
    image: RESTAURANT_IMAGES.sushiPlatter,
    imagePosition: '50% 56%',
    featured: true,
    signatureTag: 'Omakase',
    prepTime: '15 min',
  },
  {
    id: 'sig-grilled-chicken',
    name: 'Grilled Chicken Special',
    category: 'Main Courses',
    cuisine: 'Mediterranean Grill',
    shortDescription: 'Free-range chicken supreme roasted over hardwood embers with saffron jus.',
    detailNote: 'Marinated 24 hours in smoked paprika, lemon thyme, and roasted garlic, paired with charred broccolini.',
    price: 27.5,
    featured: true,
    signatureTag: 'Wood Hearth',
    prepTime: '20 min',
  },
];

export const FULL_MENU_DISHES: DishItem[] = [
  ...SIGNATURE_DISHES,
  {
    id: 'brk-truffle-brioche',
    name: 'Truffle Brioche & Poached Eggs',
    category: 'Breakfast',
    cuisine: 'European',
    shortDescription: 'Golden butter brioche, farm eggs, whipped ricotta, and warm brown butter.',
    detailNote: 'Finished with shaved chives and aged lemon zest.',
    price: 17.5,
    dietary: 'Vegetarian',
    prepTime: '12 min',
  },
  {
    id: 'brk-smoked-salmon-toast',
    name: 'Oak-Smoked Salmon Sourdough',
    category: 'Breakfast',
    cuisine: 'Nordic Fusion',
    shortDescription: 'Cold-smoked salmon, dill mascarpone, capers, and toasted country sourdough.',
    detailNote: 'Accompanied by pickled fennel and extra-virgin olive oil.',
    price: 19.0,
    prepTime: '10 min',
  },
  {
    id: 'str-burrata-heirloom',
    name: 'Charred Peach & Burrata',
    category: 'Starters',
    cuisine: 'Italian',
    shortDescription: 'Creamy Pugliese burrata, wood-blistered figs, aged balsamic, and basil oil.',
    detailNote: 'Served alongside warm hearth-baked flatbread.',
    price: 16.5,
    dietary: 'Vegetarian',
    prepTime: '8 min',
  },
  {
    id: 'str-beef-carpaccio',
    name: 'Seared Beef Carpaccio',
    category: 'Starters',
    cuisine: 'European',
    shortDescription: 'Paper-thin prime tenderloin, truffle emulsion, pine nuts, and shaved pecorino.',
    detailNote: 'Chilled plates dressed to order with cold-pressed citrus oil.',
    price: 19.5,
    prepTime: '10 min',
  },
  {
    id: 'main-herb-salmon',
    name: 'Cedar-Planked Atlantic Salmon',
    category: 'Main Courses',
    cuisine: 'Coastal Grill',
    shortDescription: 'Crisp-skin fillet kissed by aromatic cedar smoke with champagne beurre blanc.',
    detailNote: 'Served with roasted heirloom asparagus and saffron potato purée.',
    price: 34.0,
    prepTime: '19 min',
  },
  {
    id: 'brg-crispy-chicken',
    name: 'Smoked Maple Chicken Burger',
    category: 'Burgers',
    cuisine: 'American',
    shortDescription: 'Buttermilk-crisp thigh, smoked gouda, charred jalapeno slaw, honey mustard.',
    detailNote: 'On a house-baked dark sesame brioche bun.',
    price: 21.0,
    prepTime: '16 min',
  },
  {
    id: 'pst-lobster-ravioli',
    name: 'Saffron Lobster Ravioli',
    category: 'Pasta',
    cuisine: 'Italian',
    shortDescription: 'Delicate handmade pasta parcels in velvet bisque with tarragon oil.',
    detailNote: 'Topped with butter-poached lobster medallions and lemon zest.',
    price: 35.0,
    prepTime: '18 min',
  },
  {
    id: 'asn-miso-black-cod',
    name: 'Miso-Glazed Black Cod',
    category: 'Asian Food',
    cuisine: 'Japanese',
    shortDescription: '72-hour sweet white miso marinade caramelized under high wood-hearth flame.',
    detailNote: 'Plated with charred bok choy and fragrant jasmine rice.',
    price: 38.0,
    prepTime: '20 min',
  },
  {
    id: 'dst-dark-chocolate-torte',
    name: 'Smoked Dark Chocolate Torte',
    category: 'Desserts',
    cuisine: 'Patisserie',
    shortDescription: 'Single-origin 72% ganache, salted hazelnut praline, and gold leaf finish.',
    detailNote: 'Paired with Madagascar vanilla bean crème fraîche.',
    price: 14.5,
    dietary: 'Vegetarian',
    prepTime: '8 min',
  },
  {
    id: 'dst-espresso-tiramisu',
    name: 'Reserve Espresso Tiramisu',
    category: 'Desserts',
    cuisine: 'Italian',
    shortDescription: 'Savoiardi soaked in roasted espresso and dark rum beneath whipped mascarpone.',
    detailNote: 'Dusted with bitter Dutch cocoa moments before serving.',
    price: 13.5,
    dietary: 'Vegetarian',
    prepTime: '6 min',
  },
  {
    id: 'drk-smoked-old-fashioned',
    name: 'Smoked Oak Old Fashioned',
    category: 'Drinks',
    cuisine: 'Signature Cocktail',
    shortDescription: 'Small-batch bourbon, demerara syrup, orange peel, smoked under walnut glass.',
    detailNote: 'Served over a hand-carved crystal ice cube.',
    price: 16.0,
    prepTime: '5 min',
  },
  {
    id: 'drk-yuzu-botanical',
    name: 'Golden Yuzu Botanical Spritz',
    category: 'Drinks',
    cuisine: 'Zero-Proof Craft',
    shortDescription: 'Fresh yuzu citrus, rosemary infusion, tonic mist, and toasted ginger.',
    detailNote: 'Crisp non-alcoholic pairing designed for wood-fired plates.',
    price: 11.5,
    dietary: 'Zero-Proof',
    prepTime: '4 min',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-tomahawk',
    title: 'White-Oak Tomahawk Steak',
    subtitle: 'Flame-Seared Center Cut',
    image: RESTAURANT_IMAGES.heroSteak,
    objectPosition: '68% 50%',
    spanClass: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 'gal-pasta',
    title: 'Black Truffle Tagliatelle',
    subtitle: 'Handmade Italian Pasta',
    image: RESTAURANT_IMAGES.creamyPasta,
    objectPosition: '50% 50%',
    spanClass: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'gal-burger',
    title: 'Wagyu Brioche Reserve',
    subtitle: 'Aged Cheddar & Truffle Aioli',
    image: RESTAURANT_IMAGES.gourmetBurger,
    objectPosition: '50% 50%',
    spanClass: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'gal-interior',
    title: 'The Smoked Walnut Dining Hall',
    subtitle: 'Evening Architecture',
    image: RESTAURANT_IMAGES.interior,
    objectPosition: '50% 50%',
    spanClass: 'md:col-span-2 md:row-span-1',
  },
  {
    id: 'gal-sushi',
    title: 'Omakase Basalt Selection',
    subtitle: 'Toro, Aburi & Caviar Maki',
    image: RESTAURANT_IMAGES.sushiPlatter,
    objectPosition: '50% 55%',
    spanClass: 'md:col-span-2 md:row-span-1',
  },
  {
    id: 'gal-wok',
    title: 'Carbon-Wok Beef Noodles',
    subtitle: 'High-Flame Asian Craft',
    image: RESTAURANT_IMAGES.asianWok,
    objectPosition: '50% 50%',
    spanClass: 'md:col-span-1 md:row-span-2',
  },
  {
    id: 'gal-hearth-pass',
    title: 'The Open Wood-Fire Hearth',
    subtitle: 'Live Culinary Preparation',
    image: RESTAURANT_IMAGES.interior,
    objectPosition: '76% 48%',
    spanClass: 'md:col-span-2 md:row-span-1',
  },
  {
    id: 'gal-bar-amber',
    title: 'Obsidian Bar & Amber Brass',
    subtitle: 'Craft Cocktails & Wine Cellar',
    image: RESTAURANT_IMAGES.interior,
    objectPosition: '22% 52%',
    spanClass: 'md:col-span-1 md:row-span-1',
  },
];

// Clearly marked illustrative sample reviews per user brief
export const SAMPLE_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    name: 'Elena M.',
    role: 'Sample Guest Review',
    rating: 5,
    quote:
      'From the warm smoked-walnut interior to the perfectly seared tomahawk steak, every detail felt calm, deliberate, and extraordinary. The truffle tagliatelle alone is worth returning for.',
    dishOrdered: 'Premium Beef Steak & Creamy Pasta',
  },
  {
    id: 'rev-2',
    name: 'Daniel K.',
    role: 'Sample Guest Review',
    rating: 5,
    quote:
      'Rarely does a restaurant execute European pasta, an American wagyu burger, and Japanese omakase at the same level of discipline. Nothing feels rushed or crowded.',
    dishOrdered: 'Japanese Sushi Selection',
  },
  {
    id: 'rev-3',
    name: 'Sofia R.',
    role: 'Sample Guest Review',
    rating: 5,
    quote:
      'The open wood fire creates an unforgettable aroma the moment you step through the doors. Service was effortless, quiet, and genuinely welcoming throughout the evening.',
    dishOrdered: 'Asian Wok Noodles & Yuzu Spritz',
  },
  {
    id: 'rev-4',
    name: 'Marcus T.',
    role: 'Sample Guest Review',
    rating: 5,
    quote:
      'Our anniversary table overlooking the hearth exceeded every expectation. The Smoked Oak Old Fashioned and dark chocolate torte closed the night brilliantly.',
    dishOrdered: 'Grilled Chicken Special',
  },
];

export const RESTAURANT_CONTACT = {
  addressLine1: '420 Heritage Timber Boulevard',
  addressLine2: 'Culinary Quarter, Downtown District (Demo Address)',
  phone: '+1 (555) 204-8890',
  email: 'reservations@woodfood-demo.example',
  hoursWeekday: 'Mon – Thu: 11:30 AM – 11:00 PM',
  hoursWeekend: 'Fri – Sun: 10:00 AM – 12:30 AM',
  instagram: 'https://instagram.com',
  whatsapp: 'https://wa.me/15552048890',
  telegram: 'https://t.me',
  promoCode: 'WOOD20',
};
