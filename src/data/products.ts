import type { Product } from '../types/product';

export const products: Product[] = [
  {
    id: 1,
    name: "Smartphone",
    price: 699,
    stock: 50,
    category: "Electronics",
    brand: "Pixel",
    description: "Latest Pixel smartphone with 5G.",
    image: "https://via.placeholder.com/44?text=S",
    rating: 4.5,
  },
  {
    id: 2,
    name: "Headphones",
    price: 199,
    stock: 120,
    category: "Accessories",
    brand: "Sony",
    description: "Noise cancelling headphones.",
    image: "https://via.placeholder.com/44?text=H",
    rating: 4.0,
  },
  {
    id: 3,
    name: "Laptop",
    price: 1299,
    stock: 30,
    category: "Electronics",
    brand: "Dell",
    description: "Powerful laptop for professionals.",
    image: "https://via.placeholder.com/44?text=L",
    rating: 4.7,
  },
  {
    id: 4,
    name: "Smartwatch",
    price: 249,
    stock: 80,
    category: "Wearables",
    brand: "Samsung",
    description: "Fitness tracking smartwatch.",
    image: "https://via.placeholder.com/44?text=W",
    rating: 4.2,
  },
  // Add more products as needed
];