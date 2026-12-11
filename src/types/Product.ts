export interface Product {
  id: number;
  name: string;
  description: string;
  image_url: string;
  price?: number | string;
  stock?: number;
  category?: string;
}