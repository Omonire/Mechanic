export type Category = 'Engine' | 'Brakes' | 'Tires' | 'Electrical' | 'Filters' | 'Suspension';

export type Part = {
  id: string;
  name: string;
  category: Category;
  brand: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  stock: number;
  description: string;
  icon: string;
  tag?: string;
};

export const categories: ('All' | Category)[] = [
  'All',
  'Engine',
  'Brakes',
  'Tires',
  'Electrical',
  'Filters',
  'Suspension',
];

export const parts: Part[] = [
  {
    id: 'p-01',
    name: 'Ceramic Brake Pad Set',
    category: 'Brakes',
    brand: 'Brembo',
    price: 74.99,
    oldPrice: 89.99,
    rating: 4.9,
    reviews: 412,
    stock: 24,
    description: 'Low-dust ceramic pads for quiet, confident braking on daily drives.',
    icon: 'disc',
    tag: 'Best seller',
  },
  {
    id: 'p-02',
    name: 'Full-Synthetic Engine Oil 5W-30',
    category: 'Engine',
    brand: 'Mobil 1',
    price: 42.5,
    rating: 4.8,
    reviews: 289,
    stock: 60,
    description: '5 L of full-synthetic oil for strong protection in hot and cold starts.',
    icon: 'droplet',
  },
  {
    id: 'p-03',
    name: 'AGM Car Battery 70Ah',
    category: 'Electrical',
    brand: 'Varta',
    price: 139.0,
    oldPrice: 159.0,
    rating: 4.8,
    reviews: 176,
    stock: 14,
    description: 'Maintenance-free AGM battery with strong cranking power for start-stop engines.',
    icon: 'battery',
    tag: 'Deal',
  },
  {
    id: 'p-04',
    name: 'Performance Air Filter',
    category: 'Filters',
    brand: 'K&N',
    price: 54.9,
    rating: 4.7,
    reviews: 203,
    stock: 31,
    description: 'Washable, reusable filter that improves airflow and engine response.',
    icon: 'wind',
  },
  {
    id: 'p-05',
    name: 'All-Season Tire 225/45 R17',
    category: 'Tires',
    brand: 'Michelin',
    price: 128.0,
    rating: 4.9,
    reviews: 521,
    stock: 40,
    description: 'Strong wet grip and long tread life. Price is for one tire.',
    icon: 'circle',
    tag: 'Best seller',
  },
  {
    id: 'p-06',
    name: 'Iridium Spark Plug Set',
    category: 'Engine',
    brand: 'NGK',
    price: 38.25,
    rating: 4.8,
    reviews: 148,
    stock: 52,
    description: 'Set of four iridium plugs for easy starts and smoother idle.',
    icon: 'zap',
  },
  {
    id: 'p-07',
    name: 'Brake Fluid DOT 4 — 1L',
    category: 'Brakes',
    brand: 'Castrol',
    price: 16.99,
    rating: 4.7,
    reviews: 97,
    stock: 80,
    description: 'High boiling point fluid for reliable brakes under heavy load.',
    icon: 'flask',
    tag: 'Deal',
  },
  {
    id: 'p-08',
    name: 'Front Shock Absorber Pair',
    category: 'Suspension',
    brand: 'KYB',
    price: 186.0,
    rating: 4.6,
    reviews: 64,
    stock: 9,
    description: 'Gas-charged shock absorbers for a firm, controlled ride.',
    icon: 'spring',
  },
  {
    id: 'p-09',
    name: 'LED Headlight Bulb Kit H7',
    category: 'Electrical',
    brand: 'Philips',
    price: 64.99,
    rating: 4.8,
    reviews: 231,
    stock: 27,
    description: 'Bright white LED bulbs with long life and simple plug-and-play fitting.',
    icon: 'zap',
  },
  {
    id: 'p-10',
    name: 'Cabin Air Filter with Carbon',
    category: 'Filters',
    brand: 'Mann',
    price: 22.4,
    rating: 4.9,
    reviews: 352,
    stock: 75,
    description: 'Blocks dust, pollen and odor so the cabin air stays fresh.',
    icon: 'wind',
  },
  {
    id: 'p-11',
    name: 'Timing Belt Kit',
    category: 'Engine',
    brand: 'Gates',
    price: 112.0,
    rating: 4.7,
    reviews: 88,
    stock: 11,
    description: 'Belt, tensioner and idler pulleys in one complete replacement kit.',
    icon: 'cog',
  },
  {
    id: 'p-12',
    name: 'Control Arm Bushing Set',
    category: 'Suspension',
    brand: 'Lemförder',
    price: 58.75,
    rating: 4.6,
    reviews: 41,
    stock: 18,
    description: 'Heavy-duty bushings that reduce knocks and tighten steering feel.',
    icon: 'spring',
  },
];

export const getPart = (id: string) => parts.find((p) => p.id === id);
