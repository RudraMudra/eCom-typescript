export interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  category: string;
  brand: string;         // <-- Add this line
  description: string;   // <-- Add this line
  image: string;
  rating: number;
}