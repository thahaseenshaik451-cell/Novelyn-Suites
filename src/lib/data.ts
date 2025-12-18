import type { Room, Review, Amenity } from './types';

export const rooms: Room[] = [
  {
    id: 'deluxe-suite',
    name: 'Deluxe Suite',
    description: 'A spacious suite with a king-sized bed, a private balcony, and a stunning ocean view. Perfect for a luxurious getaway.',
    price: '$250 / night',
    amenities: ['wifi', 'tv', 'air-conditioning', 'ocean-view'],
    imageId: 'room-deluxe'
  },
  {
    id: 'family-apartment',
    name: 'Family Apartment',
    description: 'Two interconnected rooms with a shared living space and a kitchenette. Ideal for families or small groups.',
    price: '$400 / night',
    amenities: ['wifi', 'tv', 'air-conditioning', 'kitchenette', 'parking'],
    imageId: 'room-family'
  },
  {
    id: 'honeymoon-bungalow',
    name: 'Honeymoon Bungalow',
    description: 'A private, secluded bungalow with a plunge pool and direct beach access. The ultimate romantic escape.',
    price: '$550 / night',
    amenities: ['wifi', 'tv', 'air-conditioning', 'ocean-view', 'parking'],
    imageId: 'room-honeymoon'
  },
];

export const reviews: Review[] = [
  {
    name: 'Alice Johnson',
    date: 'October 2023',
    rating: 5,
    text: "Absolutely breathtaking views and impeccable service. The Deluxe Suite was worth every penny. We'll be back!",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
  },
  {
    name: 'Michael Smith',
    date: 'September 2023',
    rating: 5,
    text: "Our family had a wonderful time in the Family Apartment. It was spacious, clean, and the kitchenette was a lifesaver.",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026705d",
  },
  {
    name: 'Priya Patel',
    date: 'August 2023',
    rating: 4,
    text: "A beautiful hotel with a great location. The staff was friendly and helpful. The only downside was the slightly slow Wi-Fi.",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026706d",
  },
];

export const galleryImages: string[] = [
  'gallery-pool',
  'gallery-lobby',
  'gallery-beach-sunset',
  'gallery-dining',
  'gallery-suite-view',
  'gallery-exterior',
  'gallery-spa',
];
