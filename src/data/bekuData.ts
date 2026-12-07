import heroBungalowImg from '../assets/images/beku_bengaluru_bungalow_hero_1796629400142.jpg';
import courtyardMorningImg from '../assets/images/beku_courtyard_morning_1796629402215.jpg';
import cafeVerandaImg from '../assets/images/beku_cafe_veranda_1796625664730.jpg';
import pouroverBarImg from '../assets/images/beku_pourover_bar_1796629400675.jpg';
import bakeryTableImg from '../assets/images/beku_bakery_table_1796625665179.jpg';
import bookstoreCornerImg from '../assets/images/beku_bookstore_corner_1796625665461.jpg';
import communityEveningImg from '../assets/images/beku_community_evening_1796625665735.jpg';
import rainyWindowTeaImg from '../assets/images/beku_rainy_window_tea_1796629403234.jpg';
import postcardsBooksImg from '../assets/images/beku_postcards_books_1796629402456.jpg';
import savorySpreadImg from '../assets/images/beku_savory_spread_1796629401975.jpg';

export const IMAGES = {
  heroBungalow: heroBungalowImg,
  courtyardMorning: courtyardMorningImg,
  cafeVeranda: cafeVerandaImg,
  pouroverBar: pouroverBarImg,
  bakeryTable: bakeryTableImg,
  bookstoreCorner: bookstoreCornerImg,
  communityEvening: communityEveningImg,
  rainyWindowTea: rainyWindowTeaImg,
  postcardsBooks: postcardsBooksImg,
  savorySpread: savorySpreadImg,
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

export interface AfternoonMood {
  id: string;
  label: string;
  tagline: string;
  cup: string;
  bite: string;
  seat: string;
  shelf: string;
  note: string;
}

export const AFTERNOON_MOODS: AfternoonMood[] = [
  {
    id: 'slow-morning',
    label: 'Slow Morning',
    tagline: 'Easy sunlight, crisp pastry, and an unhurried first cup.',
    cup: 'Single-Origin Pour-Over',
    bite: 'Eggless Classic Butter Croissant',
    seat: 'Shaded teak table under the frangipani trees',
    shelf: 'Essays & Morning Poetry',
    note: 'Best enjoyed between 11:00 AM and 1:00 PM as the courtyard warms up.',
  },
  {
    id: 'quiet-reading',
    label: 'Quiet Reading',
    tagline: 'Settle in solo for two chapters with gentle greenery outside.',
    cup: 'Iced Ceremonial Matcha Latte',
    bite: 'Toasted Almond & Frangipane Pastry',
    seat: 'The arched window armchair beside the bookshelves',
    shelf: 'Contemporary Indian Fiction & Translations',
    note: 'Keep a pressed botanical postcard from the stationery table as your bookmark.',
  },
  {
    id: 'sweet-craving',
    label: 'Sweet Afternoon',
    tagline: 'Karnataka nostalgia folded into warm laminated layers.',
    cup: 'White Chocolate & Rose Latte',
    bite: 'Mysore Pak Croissant',
    seat: 'Breeze-cooled veranda cane chair',
    shelf: 'Art, Culinary Histories & Zines',
    note: 'Our signature pairing—rich roasted besan warmth meets floral espresso.',
  },
  {
    id: 'dusk-conversation',
    label: 'Dusk & Company',
    tagline: 'Share plates and linger past sunset beneath brass lamps.',
    cup: 'Hazelnut Cold Coffee',
    bite: 'Pickled Pineapple Pizza & Grilled Sandwiches',
    seat: 'Long indoor reading table under amber pendants',
    shelf: 'Queer & Independent Literature',
    note: 'Arrive in the early evening and stay through open readings or quiet talks.',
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

export interface ReadingNote {
  id: string;
  excerpt: string;
  context: string;
  prompt: string;
}

export const READING_NOTES: ReadingNote[] = [
  {
    id: 'note-rain-trees',
    excerpt:
      '“There are afternoons in Bengaluru when the rain trees hold the light like green glass, and an unfinished chapter is reason enough to order a second cup.”',
    context: 'Found tucked inside a poetry paperback by the window',
    prompt: 'What book are you carrying with you this week?',
  },
  {
    id: 'note-slowness',
    excerpt:
      '“To slow down is not to lose time—it is to finally inhabit the hour you are already sitting inside.”',
    context: 'Handwritten on a pressed-fern bookmark at Table 4',
    prompt: 'Leave your phone face-down for thirty minutes and read two essays.',
  },
  {
    id: 'note-kannda',
    excerpt:
      '“Bēku—a small word holding appetite, tenderness, and permission to ask for a softer pace.”',
    context: 'Notes from the founding shelf',
    prompt: 'Browse the Kannada-to-English translations on the middle shelf.',
  },
  {
    id: 'note-dusk',
    excerpt:
      '“Every good neighborhood bookstore remembers the voices that gathered around its lamps long after the chairs are stacked.”',
    context: 'Written after an evening poetry reading',
    prompt: 'Check @beku.blr for this weekend’s community circle.',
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
  title: string;
  caption: string;
  src: string;
  alt: string;
  orientation: 'landscape' | 'portrait';
}

export const GALLERY_FRAMES: GalleryFrame[] = [
  {
    id: 'rainy-window-tea',
    title: 'Dusk in the Reading Room',
    caption:
      'Warm brass table lamps, ceramic teacups, and monsoon palms framed by deep forest green shutters.',
    src: IMAGES.rainyWindowTea,
    alt: 'Two readers seated by brass lamps and open wooden shutters looking out onto lush evening foliage',
    orientation: 'landscape',
  },
  {
    id: 'postcards-books',
    title: 'Paperbacks & Pressed Ferns',
    caption:
      'Small-press editions, botanical postcards, and quiet black coffee along the sunlit window sill.',
    src: IMAGES.postcardsBooks,
    alt: 'Stack of vintage literary paperbacks with pressed fern bookmark, illustrated postcards, and ceramic coffee mug',
    orientation: 'portrait',
  },
  {
    id: 'savory-spread',
    title: 'From the Savory Kitchen',
    caption:
      'Blistered sourdough flatbreads, toasted sandwiches, and dappled afternoon shadows on weathered teak.',
    src: IMAGES.savorySpread,
    alt: 'Artisanal sourdough flatbread pizza, toasted sandwich, and olives on stoneware plates in afternoon light',
    orientation: 'landscape',
  },
];
