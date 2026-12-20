import type { GalleryPhoto, MenuItemDTO, ReservationDTO, TestimonialItem } from "./types";

export const HERO_IMAGE_URL =
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=2000&q=85";

export const STORY_IMAGE_PRIMARY =
  "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=85";

export const STORY_IMAGE_SECONDARY =
  "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&w=900&q=85";

export const INITIAL_MENU_ITEMS: MenuItemDTO[] = [
  // STARTERS
  {
    id: "menu-starter-1",
    slug: "burrata-fig-saffron",
    name: "Artisan Burrata & Black Fig",
    description:
      "Creamy Pugliese burrata resting on saffron-poached Atlas figs, aged pomegranate molasses, toasted pistachios, and basil oil.",
    price: 115,
    category: "Starters",
    imageUrl:
      "https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&w=900&q=85",
    badges: ["Chef's Special", "Vegetarian"],
    featured: true,
    available: true,
    sortOrder: 1,
  },
  {
    id: "menu-starter-2",
    slug: "charred-atlantic-octopus",
    name: "Charred Atlantic Octopus",
    description:
      "Wood-fired Dakhla octopus over smoked chickpea velouté, preserved Amalfi lemon gremolata, and crispy harissa oil.",
    price: 155,
    category: "Starters",
    imageUrl:
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=85",
    badges: ["Spicy", "Gluten-Free"],
    featured: true,
    available: true,
    sortOrder: 2,
  },
  {
    id: "menu-starter-3",
    slug: "truffle-briouat-trio",
    name: "Lamb & Black Truffle Briouats",
    description:
      "Crisp warqa pastry parcels filled with slow-braised shoulder of lamb, caramelized onion confit, and shaved Perigord truffle honey.",
    price: 125,
    category: "Starters",
    imageUrl:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=85",
    badges: ["Signature"],
    featured: false,
    available: true,
    sortOrder: 3,
  },
  {
    id: "menu-starter-4",
    slug: "roasted-eggplant-zaalouk",
    name: "Smoked Heritage Zaalouk",
    description:
      "Ember-roasted aubergine, heirloom tomato confit, whipped goat cheese quenelle, dukkah crunch, and warm sourdough flatbread.",
    price: 85,
    category: "Starters",
    imageUrl:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=85",
    badges: ["Vegetarian"],
    featured: false,
    available: true,
    sortOrder: 4,
  },

  // MAINS
  {
    id: "menu-main-1",
    slug: "saffron-lamb-shank-tagine",
    name: "12-Hour Saffron Lamb Shank",
    description:
      "Slow-braised Middle Atlas lamb shank glazed with Taliouine saffron jus, caramelized prunes, roasted almonds, and sesame tuile.",
    price: 265,
    category: "Mains",
    imageUrl:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",
    badges: ["Chef's Special", "Gluten-Free"],
    featured: true,
    available: true,
    sortOrder: 1,
  },
  {
    id: "menu-main-2",
    slug: "pan-seared-sea-bass",
    name: "Mediterranean Sea Bass Royale",
    description:
      "Line-caught wild sea bass with crispy skin, fennel pollen purée, charred baby artichokes, and chermoula beurre blanc.",
    price: 245,
    category: "Mains",
    imageUrl:
      "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=900&q=85",
    badges: ["Gluten-Free", "Signature"],
    featured: true,
    available: true,
    sortOrder: 2,
  },
  {
    id: "menu-main-3",
    slug: "prime-beef-tenderloin",
    name: "Black Angus Fillet & Harissa Jus",
    description:
      "Char-grilled tenderloin resting on truffle potato mousseline, blistered pearl onions, wild mushrooms, and aged ras el hanout reduction.",
    price: 295,
    category: "Mains",
    imageUrl:
      "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=900&q=85",
    badges: ["Chef's Special", "Spicy"],
    featured: true,
    available: true,
    sortOrder: 3,
  },
  {
    id: "menu-main-4",
    slug: "saffron-wild-mushroom-risotto",
    name: "Golden Saffron & Porcini Risotto",
    description:
      "Carnaroli rice finished with 24-month Parmigiano-Reggiano, seared chanterelles, crispy sage, and Moroccan argan drizzle.",
    price: 195,
    category: "Mains",
    imageUrl:
      "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=900&q=85",
    badges: ["Vegetarian", "Gluten-Free"],
    featured: false,
    available: true,
    sortOrder: 4,
  },

  // DESSERTS
  {
    id: "menu-dessert-1",
    slug: "dark-chocolate-cardamom-fondant",
    name: "Valrhona & Cardamom Fondant",
    description:
      "Molten 70% dark chocolate cake infused with green cardamom, paired with toasted pistachio gelato and smoked sea salt.",
    price: 95,
    category: "Desserts",
    imageUrl:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85",
    badges: ["Signature"],
    featured: true,
    available: true,
    sortOrder: 1,
  },
  {
    id: "menu-dessert-2",
    slug: "orange-blossom-millefeuille",
    name: "Orange Blossom Mille-Feuille",
    description:
      "Caramelized puff pastry layered with silky almond diplomat cream, fresh blood orange segments, and rose petal gel.",
    price: 88,
    category: "Desserts",
    imageUrl:
      "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=85",
    badges: ["Chef's Special", "Vegetarian"],
    featured: false,
    available: true,
    sortOrder: 2,
  },
  {
    id: "menu-dessert-3",
    slug: "pistachio-honey-creme-brulee",
    name: "Pistachio & Atlas Honey Crème",
    description:
      "Classic velvet custard infused with wildflower honey and roasted Bronte pistachios beneath a whisper-thin burnt sugar crust.",
    price: 82,
    category: "Desserts",
    imageUrl:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=85",
    badges: ["Gluten-Free", "Vegetarian"],
    featured: false,
    available: true,
    sortOrder: 3,
  },

  // DRINKS
  {
    id: "menu-drink-1",
    slug: "casablanca-saffron-sour",
    name: "Casablanca Saffron Elixir",
    description:
      "House-crafted zero-proof botanical infusion with Taliouine saffron threads, Meyer lemon, rosemary smoke, and silky aquafaba foam.",
    price: 75,
    category: "Drinks",
    imageUrl:
      "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=900&q=85",
    badges: ["Signature"],
    featured: true,
    available: true,
    sortOrder: 1,
  },
  {
    id: "menu-drink-2",
    slug: "atlas-ceremonial-mint-tea",
    name: "Imperial Atlas Mint Tea",
    description:
      "First-harvest gunpowder green tea steeped tableside with fresh nana mint, orange blossom distillate, and toasted pine nuts.",
    price: 55,
    category: "Drinks",
    imageUrl:
      "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=900&q=85",
    badges: ["Traditional", "Vegan"],
    featured: false,
    available: true,
    sortOrder: 2,
  },
  {
    id: "menu-drink-3",
    slug: "blood-orange-hibiscus-spritz",
    name: "Hibiscus & Blood Orange Spritz",
    description:
      "Ruby hibiscus reduction brightened with pressed Moroccan citrus, pink peppercorn syrup, and crisp sparkling botanical tonic.",
    price: 68,
    category: "Drinks",
    imageUrl:
      "https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=900&q=85",
    badges: ["Refreshing", "Vegan"],
    featured: false,
    available: true,
    sortOrder: 3,
  },
  {
    id: "menu-drink-4",
    slug: "atlas-reserve-espresso-tonic",
    name: "Spiced Cardamom Espresso",
    description:
      "Single-origin slow-roasted espresso layered over chilled tonic water, charred orange peel, and crushed green cardamom pods.",
    price: 60,
    category: "Drinks",
    imageUrl:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85",
    badges: ["Crafted"],
    featured: false,
    available: true,
    sortOrder: 4,
  },
];

function formatFutureDate(daysFromToday: number): string {
  const date = new Date();
  date.setDate(date.getDate() + daysFromToday);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export const INITIAL_RESERVATIONS: ReservationDTO[] = [
  {
    id: "res-demo-1",
    confirmationCode: "LAD-4821",
    name: "Salma Benjelloun",
    email: "salma.b@example.ma",
    phone: "+212 6 61 42 88 10",
    date: formatFutureDate(1),
    time: "20:30",
    guests: 4,
    notes: "Anniversary dinner — quiet corner table near the lantern wall if possible.",
    status: "confirmed",
    createdAt: new Date(Date.now() - 1000 * 60 * 180).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
  },
  {
    id: "res-demo-2",
    confirmationCode: "LAD-5914",
    name: "Karim El Mansouri",
    email: "karim.elmansouri@example.com",
    phone: "+212 6 70 15 39 22",
    date: formatFutureDate(2),
    time: "21:00",
    guests: 2,
    notes: "One vegetarian tasting preference, no shellfish allergy.",
    status: "pending",
    createdAt: new Date(Date.now() - 1000 * 60 * 55).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 55).toISOString(),
  },
  {
    id: "res-demo-3",
    confirmationCode: "LAD-7036",
    name: "Clara & Julien Laurent",
    email: "clara.laurent@example.fr",
    phone: "+33 6 12 48 90 34",
    date: formatFutureDate(3),
    time: "19:30",
    guests: 6,
    notes: "Celebrating a birthday with dessert candles.",
    status: "pending",
    createdAt: new Date(Date.now() - 1000 * 60 * 25).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 25).toISOString(),
  },
  {
    id: "res-demo-4",
    confirmationCode: "LAD-2190",
    name: "Youssef Tazi",
    email: "y.tazi@example.ma",
    phone: "+212 6 54 90 12 77",
    date: formatFutureDate(0),
    time: "20:00",
    guests: 3,
    notes: "Schedule changed; requested cancellation.",
    status: "cancelled",
    createdAt: new Date(Date.now() - 1000 * 60 * 320).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "gal-1",
    title: "The Main Dining Salon",
    caption: "Warm brass lanterns, sculpted plaster arches, and intimate candlelight in the heart of Gauthier.",
    category: "Ambiance",
    imageUrl:
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=85",
    span: "tall",
  },
  {
    id: "gal-2",
    title: "Plating Precision",
    caption: "Every evening service begins with freshly toasted spices and hand-pressed citrus reductions.",
    category: "Culinary Craft",
    imageUrl:
      "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=1000&q=85",
    span: "standard",
  },
  {
    id: "gal-3",
    title: "Saffron & Fire",
    caption: "Slow-braised lamb and Atlantic catch finished over olive-wood embers.",
    category: "Signature Dishes",
    imageUrl:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=85",
    span: "standard",
  },
  {
    id: "gal-4",
    title: "Evening Elixir Bar",
    caption: "Zero-proof botanical infusions and spiced aperitifs crafted to order.",
    category: "Bar & Lounge",
    imageUrl:
      "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1000&q=85",
    span: "standard",
  },
  {
    id: "gal-5",
    title: "Candlelit Gatherings",
    caption: "Private tasting tables curated for milestone celebrations and intimate dinners.",
    category: "Hospitality",
    imageUrl:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=85",
    span: "wide",
  },
  {
    id: "gal-6",
    title: "Sweet Finales",
    caption: "Delicate French patisserie techniques elevated by Atlas honey, rose, and cardamom.",
    category: "Patisserie",
    imageUrl:
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1000&q=85",
    span: "standard",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "rev-1",
    author: "Nadia Chraibi",
    origin: "Casablanca",
    role: "Food Columnist",
    rating: 5,
    quote:
      "L'Atelier Dar manages something rare: honoring the soul of Moroccan hospitality while plating with the restraint and brilliance of a Parisian tasting room. The 12-hour saffron lamb shank is unforgettable.",
    dateLabel: "Verified Guest · November",
  },
  {
    id: "rev-2",
    author: "Marc & Hélène Moreau",
    origin: "Paris, France",
    role: "Frequent Visitors",
    rating: 5,
    quote:
      "The room glows like amber after sunset. Every course arrived with effortless pacing, from the charred Atlantic octopus to the orange blossom mille-feuille. Our favorite evening in Casablanca.",
    dateLabel: "Verified Guest · October",
  },
  {
    id: "rev-3",
    author: "Omar Berrada",
    origin: "Rabat",
    role: "Architect & Collector",
    rating: 5,
    quote:
      "Sublime lighting, deeply comforting flavors, and service that feels genuinely warm rather than rehearsed. The Casablanca Saffron Elixir alone deserves a return visit.",
    dateLabel: "Verified Guest · December",
  },
];
