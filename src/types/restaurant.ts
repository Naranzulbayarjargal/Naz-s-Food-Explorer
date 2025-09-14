export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  price: string;
  rating: number;
  reviews: number;
  lat: number;
  lng: number;
  neighborhood: string;
  vibe: string[];
}

export interface FilterState {
  cuisine: string;
  price: string;
}
