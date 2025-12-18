export type Amenity =
  | 'wifi'
  | 'tv'
  | 'air-conditioning'
  | 'kitchenette'
  | 'parking'
  | 'ocean-view';

export type Room = {
  id: string;
  name: string;
  description: string;
  price: string;
  amenities: Amenity[];
  imageId: string;
};

export type Review = {
  name: string;
  date: string;
  rating: number;
  text: string;
  avatar: string;
};
