import type { Product } from '../types/product';

export const products: Product[] = [
  {
    id: 1,
    name: "Smartphone",
    price: 699,
    stock: 50,
    category: "Electronics",
    image: "https://via.placeholder.com/100"
  },
  {
    id: 2,
    name: "Headphones",
    price: 199,
    stock: 120,
    category: "Accessories",
    image: "https://via.placeholder.com/100"
  }
  // Add more products as needed
];