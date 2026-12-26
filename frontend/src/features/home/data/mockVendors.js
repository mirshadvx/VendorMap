/**
 * Demonstration data for the VendorMap homepage.
 *
 * Every vendor below is FICTIONAL sample data for Kozhikode, Kerala.
 * Coordinates, stalls, products and prices are illustrative only and do
 * not represent real active vendors or live prices.
 *
 * Shape matches the planned FastAPI vendor response so this module can
 * later be replaced by an API call without changing presentational UI.
 */

/** Reference point used for approximate distances when location is off. */
export const DEMO_CENTER = {
  name: "Kozhikode, Kerala",
  latitude: 11.2588,
  longitude: 75.7804,
}

export const CATEGORIES = [
  { id: "all", label: "All vendors", icon: "LayoutGrid" },
  { id: "fruits", label: "Fruits", icon: "Cherry" },
  { id: "vegetables", label: "Vegetables", icon: "Carrot" },
  { id: "drinks", label: "Fresh drinks", icon: "CupSoda" },
  { id: "snacks", label: "Snacks", icon: "Cookie" },
  { id: "flowers", label: "Flowers", icon: "Flower2" },
  { id: "other", label: "Other products", icon: "Package" },
]

const minutesAgo = (minutes) =>
  new Date(Date.now() - minutes * 60 * 1000).toISOString()

export const SAMPLE_VENDORS = [
  {
    id: "sajeevan-fruit-cart",
    name: "Sajeevan's Fruit Cart",
    category: "fruits",
    description:
      "A pushcart piled with ripe bananas, mangoes and papaya, usually parked beside the bus stand.",
    image: "/images/fruits.webp",
    latitude: 11.2596,
    longitude: 75.7912,
    address: "Mavoor Road, near KSRTC Stand, Kozhikode",
    products: [
      { id: "p1", name: "Nendran banana", price: 60, unit: "per dozen" },
      { id: "p2", name: "Ripe mango", price: 120, unit: "per kg" },
      { id: "p3", name: "Papaya", price: 45, unit: "per kg" },
      { id: "p4", name: "Pineapple", price: 40, unit: "per piece" },
    ],
    availability: "available",
    updatedAt: minutesAgo(12),
  },
  {
    id: "lakshmi-vegetable-stall",
    name: "Lakshmi Vegetable Stall",
    category: "vegetables",
    description:
      "Everyday vegetables bought fresh each morning, sorted into baskets for quick picking.",
    image: "/images/vegetables.webp",
    latitude: 11.2548,
    longitude: 75.7805,
    address: "Mananchira Square, Kozhikode",
    products: [
      { id: "p1", name: "Tomato", price: 32, unit: "per kg" },
      { id: "p2", name: "Lady's finger", price: 48, unit: "per kg" },
      { id: "p3", name: "Drumstick", price: 40, unit: "per kg" },
      { id: "p4", name: "Green chilli", price: 60, unit: "per kg" },
    ],
    availability: "available",
    updatedAt: minutesAgo(25),
  },
  {
    id: "coastal-sip-juice",
    name: "Coastal Sip Fresh Juice",
    category: "drinks",
    description:
      "Cool drinks for a hot evening: tender coconut, lime juice and spiced buttermilk.",
    image: "/images/drinks.webp",
    latitude: 11.2504,
    longitude: 75.7682,
    address: "Beach Road, near Kozhikode Beach, Kozhikode",
    products: [
      { id: "p1", name: "Tender coconut", price: 45, unit: "per piece" },
      { id: "p2", name: "Lime juice", price: 25, unit: "per glass" },
      { id: "p3", name: "Sambharam", price: 20, unit: "per glass" },
      { id: "p4", name: "Watermelon juice", price: 35, unit: "per glass" },
    ],
    availability: "available",
    updatedAt: minutesAgo(8),
  },
  {
    id: "ammas-snack-cart",
    name: "Amma's Snack Cart",
    category: "snacks",
    description:
      "Hot evening snacks fried to order, with tea poured from a steel kettle.",
    image: "/images/snacks.webp",
    latitude: 11.2455,
    longitude: 75.7878,
    address: "Palayam Junction, Kozhikode",
    products: [
      { id: "p1", name: "Pazham pori", price: 15, unit: "per piece" },
      { id: "p2", name: "Parippu vada", price: 12, unit: "per piece" },
      { id: "p3", name: "Sundal", price: 30, unit: "per packet" },
      { id: "p4", name: "Chai", price: 15, unit: "per glass" },
    ],
    availability: "limited",
    updatedAt: minutesAgo(5),
  },
  {
    id: "muthus-flower-stall",
    name: "Muthu's Flower Stall",
    category: "flowers",
    description:
      "Fresh jasmine, chethi and arali garlands strung each morning for temples and homes.",
    image: "/images/flowers.webp",
    latitude: 11.2629,
    longitude: 75.7772,
    address: "Thali Temple Road, Kozhikode",
    products: [
      { id: "p1", name: "Jasmine (malli)", price: 30, unit: "per bunch" },
      { id: "p2", name: "Chethi", price: 35, unit: "per bunch" },
      { id: "p3", name: "Arali garland", price: 50, unit: "per metre" },
      { id: "p4", name: "Rose", price: 10, unit: "per piece" },
    ],
    availability: "available",
    updatedAt: minutesAgo(40),
  },
  {
    id: "homemade-pickle-spice-stall",
    name: "Homemade Pickle & Spice Stall",
    category: "other",
    description:
      "Small-batch pickles, banana chips and local honey packed in reusable glass jars.",
    image: "/images/other.webp",
    latitude: 11.2477,
    longitude: 75.7647,
    address: "Meenchanda, Kozhikode",
    products: [
      { id: "p1", name: "Banana chips", price: 90, unit: "per 250 g" },
      { id: "p2", name: "Lime pickle", price: 80, unit: "per 250 g" },
      { id: "p3", name: "Wild honey", price: 220, unit: "per 250 ml" },
      { id: "p4", name: "Black pepper", price: 180, unit: "per 100 g" },
    ],
    availability: "limited",
    updatedAt: minutesAgo(55),
  },
  {
    id: "koyas-mango-corner",
    name: "Koya's Mango Corner",
    category: "fruits",
    description:
      "Seasonal mangoes and guavas from nearby farms, sold by the kilogram.",
    image: "/images/fruits.webp",
    latitude: 11.264,
    longitude: 75.8005,
    address: "Thondayad Junction, Kozhikode",
    products: [
      { id: "p1", name: "Sweet mango", price: 110, unit: "per kg" },
      { id: "p2", name: "Nendran banana", price: 55, unit: "per dozen" },
      { id: "p3", name: "Guava", price: 50, unit: "per kg" },
    ],
    availability: "available",
    updatedAt: minutesAgo(18),
  },
  {
    id: "green-basket-vegetables",
    name: "Green Basket Vegetables",
    category: "vegetables",
    description:
      "A small roadside table with farm-fresh greens, cucumber and beans.",
    image: "/images/vegetables.webp",
    latitude: 11.2733,
    longitude: 75.7845,
    address: "Eranhipalam, near Civil Station, Kozhikode",
    products: [
      { id: "p1", name: "Cucumber", price: 28, unit: "per kg" },
      { id: "p2", name: "Beans", price: 60, unit: "per kg" },
      { id: "p3", name: "Cabbage", price: 26, unit: "per kg" },
      { id: "p4", name: "Curry leaves", price: 10, unit: "per bunch" },
    ],
    availability: "limited",
    updatedAt: minutesAgo(33),
  },
  {
    id: "chali-fresh-drinks",
    name: "Chali Fresh Drinks",
    category: "drinks",
    description:
      "Traditional nannari sarbath, pineapple juice and chilled tender coconuts.",
    image: "/images/drinks.webp",
    latitude: 11.244,
    longitude: 75.7905,
    address: "Kallai Road, Kozhikode",
    products: [
      { id: "p1", name: "Tender coconut", price: 40, unit: "per piece" },
      { id: "p2", name: "Pineapple juice", price: 30, unit: "per glass" },
      { id: "p3", name: "Nannari sarbath", price: 25, unit: "per glass" },
    ],
    availability: "available",
    updatedAt: minutesAgo(22),
  },
  {
    id: "evening-tea-bites",
    name: "Evening Tea & Bites",
    category: "snacks",
    description:
      "A compact tea stall for commuters, with uzhunnu vada and bonda through the evening.",
    image: "/images/snacks.webp",
    latitude: 11.26,
    longitude: 75.7838,
    address: "Vellayil, Kozhikode",
    products: [
      { id: "p1", name: "Uzhunnu vada", price: 12, unit: "per piece" },
      { id: "p2", name: "Bonda", price: 10, unit: "per piece" },
      { id: "p3", name: "Chai", price: 12, unit: "per glass" },
    ],
    availability: "available",
    updatedAt: minutesAgo(15),
  },
]
