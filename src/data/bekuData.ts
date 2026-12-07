import heroCourtyardImg from '../assets/images/beku_hero_courtyard_1796625664701.jpg';
import cafeVerandaImg from '../assets/images/beku_cafe_veranda_1796625664730.jpg';
import bakeryTableImg from '../assets/images/beku_bakery_table_1796625665179.jpg';
import bookstoreCornerImg from '../assets/images/beku_bookstore_corner_1796625665461.jpg';
import gardenSeatingImg from '../assets/images/beku_garden_seating_1796625665433.jpg';
import communityEveningImg from '../assets/images/beku_community_evening_1796625665735.jpg';

export const IMAGES = {
  heroCourtyard: heroCourtyardImg,
  cafeVeranda: cafeVerandaImg,
  bakeryTable: bakeryTableImg,
  bookstoreCorner: bookstoreCornerImg,
  gardenSeating: gardenSeatingImg,
  communityEvening: communityEveningImg,
} as const;

export const BUSINESS_INFO = {
  name: 'Bēku',
  fullTitle: 'Bēku — Café, Bakery & Bookstore',
  tagline: 'A little space to slow down.',
  addressLine1: '542, 9th Cross Road, 3rd Phase',
  addressLine2: 'JP Nagar, Bengaluru, Karnataka 560078, India',
  fullAddress:
    '542, 9th Cross Road, 3rd Phase, JP Nagar, Bengaluru, Karnataka 560078, India',
  phoneDisplay: '+91 90087 98842',
  phoneHref: 'tel:+919008798842',
  instagramHandle: '@beku.blr',
  instagramUrl: 'https://www.instagram.com/beku.blr/',
  websiteLabel: 'bekublr.in',
  websiteUrl: 'https://bekublr.in/',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Beku+Cafe+Bakery+Bookstore+JP+Nagar+Bengaluru',
  hoursSummary: 'Open Daily · 11:00 AM – 11:00 PM',
  hoursNote:
    'Hours may shift slightly for evening readings or community gatherings—check @beku.blr before visiting.',
} as const;

export type MenuCategoryKey = 'coffee' | 'bakery' | 'kitchen';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategoryKey;
  categoryLabel: string;
  description: string;
  note?: string;
}

/**
 * BĒKU MENU DATA
 * To add, edit, or retire seasonal items:
 * Update the entries below and save the file. Categories map automatically to the Menu section tabs.
 */
export const MENU_CATEGORIES: { key: 'all' | MenuCategoryKey; label: string }[] = [
  { key: 'all', label: 'All Offerings' },
  { key: 'coffee', label: 'Coffee & Botanicals' },
  { key: 'bakery', label: 'Bakery & Pastries' },
  { key: 'kitchen', label: 'Savory Kitchen' },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'white-choc-rose-latte',
    name: 'White Chocolate & Rose Latte',
    category: 'coffee',
    categoryLabel: 'Signature Latte',
    description:
      'Velvety steamed milk, espresso, gentle white chocolate sweetness, and dried rose petals.',
    note: 'House favorite',
  },
  {
    id: 'ceremonial-matcha',
    name: 'Iced Ceremonial Matcha Latte',
    category: 'coffee',
    categoryLabel: 'Tea & Botanicals',
    description:
      'Stone-ground Japanese green tea whisked to order and poured over cold milk and ice.',
  },
  {
    id: 'hazelnut-cold-coffee',
    name: 'Hazelnut Cold Coffee',
    category: 'coffee',
    categoryLabel: 'Cold Brew & Espresso',
    description:
      'Chilled house espresso blended with roasted hazelnut notes for warm Bengaluru afternoons.',
  },
  {
    id: 'specialty-espresso',
    name: 'Single-Origin Espresso & Pour-Overs',
    category: 'coffee',
    categoryLabel: 'Specialty Coffee',
    description:
      'Dialed-in daily roasts served black or with dairy and plant-based milk alternatives.',
  },
  {
    id: 'mysore-pak-croissant',
    name: 'Mysore Pak Croissant',
    category: 'bakery',
    categoryLabel: 'Signature Bake',
    description:
      'Playfully known as the Mysore Pak Prashant—flaky laminated pastry layered with rich, ghee-roasted besan sweetness.',
    note: 'Baked fresh in small batches',
  },
  {
    id: 'eggless-croissant',
    name: 'Eggless Classic Butter Croissant',
    category: 'bakery',
    categoryLabel: 'Viennoiserie',
    description:
      'Crisp, honeycomb-layered French pastry crafted completely eggless and served warm from the oven.',
  },
  {
    id: 'almond-pastry',
    name: 'Toasted Almond & Frangipane Pastry',
    category: 'bakery',
    categoryLabel: 'Viennoiserie',
    description:
      'Twice-baked croissant filled with nutty almond cream and finished with toasted flaked almonds.',
  },
  {
    id: 'pickled-pineapple-pizza',
    name: 'Pickled Pineapple Pizza',
    category: 'kitchen',
    categoryLabel: 'Kitchen Plate',
    description:
      'House-fermented crust topped with tangy pickled pineapple, bright herbs, and melted cheese.',
  },
  {
    id: 'handmade-pastas',
    name: 'Artisanal Pastas & Warm Bowls',
    category: 'kitchen',
    categoryLabel: 'Comfort Mains',
    description:
      'Seasonal vegetarian sauces, slow-simmered aromatics, and nourishing grain bowls prepared fresh to order.',
  },
  {
    id: 'sandwiches-devil-eggs',
    name: 'Grilled Sandwiches & Devil Fried Eggs',
    category: 'kitchen',
    categoryLabel: 'Small Plates',
    description:
      'Hearty café sandwiches on house bread alongside spiced small plates made for sharing at the table.',
  },
];

export interface BookstoreShelf {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
}

export const BOOKSTORE_SHELVES: BookstoreShelf[] = [
  {
    id: 'fiction-poetry',
    title: 'Contemporary Fiction & Poetry',
    subtitle: 'South Asian voices, translated novels & quiet verse',
    description:
      'Thoughtfully selected paperbacks from Indian independent presses and international literary houses—titles meant to be read in a single sunlit afternoon.',
    highlights: [
      'Indian & Kannada translations',
      'Small-press poetry chapbooks',
      'Short story anthologies',
    ],
  },
  {
    id: 'queer-indie',
    title: 'Queer & Independent Literature',
    subtitle: 'Affirming memoirs, essays & cultural histories',
    description:
      'Rooted in Bēku’s vision as an inclusive neighborhood sanctuary, our shelves champion queer storytelling, feminist criticism, and personal essays.',
    highlights: [
      'Queer fiction & memoir',
      'Essays on city & belonging',
      'Independent zines',
    ],
  },
  {
    id: 'art-monographs',
    title: 'Art, Architecture & Slow Living',
    subtitle: 'Visual monographs, design journals & botanical guides',
    description:
      'Coffee-table volumes exploring tropical architecture, South Indian craft, culinary histories, and independent illustration.',
    highlights: [
      'Illustrated art books',
      'Culinary & botanical reads',
      'Print journals',
    ],
  },
  {
    id: 'paper-goods',
    title: 'Postcards, Bookmarks & Local Craft',
    subtitle: 'Keepsakes by Bengaluru illustrators and makers',
    description:
      'A tactile table of nostalgic postcards, letterpress bookmarks, notebooks, and small-batch stationery crafted by local artists.',
    highlights: [
      'Artist postcards',
      'Handmade bookmarks',
      'Neighborhood ephemera',
    ],
  },
];

export interface CommunityFormat {
  number: string;
  title: string;
  cadence: string;
  description: string;
}

export const COMMUNITY_FORMATS: CommunityFormat[] = [
  {
    number: '01',
    title: 'Author Readings & Book Launches',
    cadence: 'Intimate evenings',
    description:
      'Close-knit conversations with writers, poets, and translators beneath warm pendant light, followed by unhurried Q&A over coffee.',
  },
  {
    number: '02',
    title: 'Hands-On Creative Workshops',
    cadence: 'Weekend mornings',
    description:
      'Zine-making, botanical sketching, letter-writing circles, and tactile craft sessions hosted by Bengaluru artists and makers.',
  },
  {
    number: '03',
    title: 'Open Community Gatherings',
    cadence: 'Throughout the month',
    description:
      'Listening rooms, quiet reading hours, and inclusive neighborhood meetups where strangers arrive solo and leave with new friends.',
  },
];

export interface GalleryFrame {
  id: string;
  figure: string;
  title: string;
  caption: string;
  src: string;
  alt: string;
  orientation: 'landscape' | 'portrait';
  objectPosition?: string;
}

export const GALLERY_FRAMES: GalleryFrame[] = [
  {
    id: 'veranda-light',
    figure: 'Fig. 01',
    title: 'Morning Veranda',
    caption: 'Stone pillars, woven cane chairs, and dappled JP Nagar tree shade.',
    src: IMAGES.heroCourtyard,
    alt: 'Bēku heritage bungalow veranda surrounded by tropical foliage and terracotta pots in morning light',
    orientation: 'landscape',
    objectPosition: 'object-[50%_78%]',
  },
  {
    id: 'bookstore-nook',
    figure: 'Fig. 02',
    title: 'The Reading Arch',
    caption: 'Floor-to-ceiling teak bookshelves beside the sunlit garden window.',
    src: IMAGES.bookstoreCorner,
    alt: 'Teak bookshelves and wooden reading armchair with handloom throw by an arched window',
    orientation: 'portrait',
    objectPosition: 'object-center',
  },
  {
    id: 'bakery-afternoon',
    figure: 'Fig. 03',
    title: 'From the Pastry Counter',
    caption: 'Warm laminated croissants paired with iced matcha and rose lattes.',
    src: IMAGES.bakeryTable,
    alt: 'Flaky golden croissants on stoneware plates with iced matcha latte and rose latte on a wooden table',
    orientation: 'landscape',
    objectPosition: 'object-center',
  },
  {
    id: 'courtyard-reader',
    figure: 'Fig. 04',
    title: 'Garden Sanctuary',
    caption: 'A quiet table beneath frangipani blossoms for unhurried reading.',
    src: IMAGES.gardenSeating,
    alt: 'Guest reading a book with iced coffee at a wooden table in a lush Bengaluru courtyard garden',
    orientation: 'portrait',
    objectPosition: 'object-[50%_82%]',
  },
  {
    id: 'window-latte',
    figure: 'Fig. 05',
    title: 'Louvred Shadows',
    caption: 'Handwritten notes and ceramic stoneware along the sunlit veranda.',
    src: IMAGES.cafeVeranda,
    alt: 'Ceramic latte cup and open notebook on a dark teak table beside wooden louvred windows',
    orientation: 'landscape',
    objectPosition: 'object-center',
  },
  {
    id: 'evening-reading',
    figure: 'Fig. 06',
    title: 'After Dusk at Bēku',
    caption: 'Neighborhood book readings and shared warmth beneath amber lamps.',
    src: IMAGES.communityEvening,
    alt: 'Intimate evening book reading inside Bēku surrounded by bookshelves and warm lighting',
    orientation: 'landscape',
    objectPosition: 'object-center',
  },
];
