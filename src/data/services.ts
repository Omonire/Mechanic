export type Service = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  duration: string;
  rating: number;
  jobs: string;
  icon: string;
  featured?: boolean;
  includes: string[];
};

export const services: Service[] = [
  {
    id: 'oil-change',
    name: 'Premium Oil Change',
    tagline: 'Fresh oil. Full filter. Done in 30 minutes.',
    description:
      'We drain the old oil, replace the filter and refill with full-synthetic oil matched to your engine.',
    price: 49,
    duration: '30 min',
    rating: 4.9,
    jobs: '12k+',
    icon: 'droplet',
    featured: true,
    includes: ['Full-synthetic oil', 'New oil filter', '21-point check'],
  },
  {
    id: 'brake-service',
    name: 'Brake Repair',
    tagline: 'Pads, rotors and fluid. Stop with confidence.',
    description:
      'Our mechanics inspect the full brake system and replace worn pads, rotors or brake fluid.',
    price: 120,
    duration: '1.5 hrs',
    rating: 4.8,
    jobs: '8.4k+',
    icon: 'disc',
    featured: true,
    includes: ['Pad replacement', 'Rotor inspection', 'Brake fluid top-up'],
  },
  {
    id: 'diagnostics',
    name: 'Engine Diagnostics',
    tagline: 'Find the fault before you pay for it.',
    description:
      'Computer scan plus a hands-on check by a certified mechanic. You get a clear report and a fixed quote.',
    price: 59,
    duration: '45 min',
    rating: 4.9,
    jobs: '6.1k+',
    icon: 'gauge',
    featured: true,
    includes: ['OBD-II scan', 'Clear fault report', 'Fixed-price quote'],
  },
  {
    id: 'tire-service',
    name: 'Tire Rotation & Fit',
    tagline: 'Even wear. Better grip. Safer miles.',
    description: 'Rotation, balancing and pressure check. New tires can be fitted on the same visit.',
    price: 35,
    duration: '40 min',
    rating: 4.8,
    jobs: '9.2k+',
    icon: 'circle',
    includes: ['Rotation', 'Wheel balancing', 'Pressure check'],
  },
  {
    id: 'battery',
    name: 'Battery Replacement',
    tagline: 'Test, swap and recycle the old battery.',
    description: 'We test your charging system and fit a new battery that meets your car spec.',
    price: 89,
    duration: '25 min',
    rating: 4.9,
    jobs: '5.7k+',
    icon: 'battery',
    includes: ['Charging test', 'New battery fitted', 'Old battery recycled'],
  },
  {
    id: 'ac-service',
    name: 'AC Service & Regas',
    tagline: 'Cold air again, before summer hits.',
    description: 'Leak check, filter clean and refrigerant regas for a cabin that actually cools.',
    price: 79,
    duration: '50 min',
    rating: 4.7,
    jobs: '4.3k+',
    icon: 'wind',
    includes: ['Leak test', 'Cabin filter clean', 'Refrigerant regas'],
  },
  {
    id: 'full-inspection',
    name: 'Full Vehicle Inspection',
    tagline: 'A complete health report for your car.',
    description: 'A 60-point inspection covering engine, brakes, suspension, tires, lights and fluids.',
    price: 99,
    duration: '1 hr',
    rating: 5.0,
    jobs: '3.9k+',
    icon: 'shield',
    includes: ['60-point check', 'Photo report', 'Repair roadmap'],
  },
  {
    id: 'alignment',
    name: 'Wheel Alignment',
    tagline: 'Drive straight. Save your tires.',
    description: 'Laser alignment of all four wheels so your car tracks true and wears tires evenly.',
    price: 69,
    duration: '45 min',
    rating: 4.8,
    jobs: '4.8k+',
    icon: 'compass',
    includes: ['4-wheel laser align', 'Steering check', 'Before/after printout'],
  },
];

export const getService = (id: string | null | undefined) => services.find((s) => s.id === id);

export const timeSlots = ['08:00', '09:30', '11:00', '12:30', '14:00', '15:30', '17:00'];
