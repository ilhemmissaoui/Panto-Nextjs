
export type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  imageUrl: string;
  rating: number;
};

export const products: Product[] = [
  
  {
    id: 1,
    name: "Comfortable Chair",
    category: "Chair",
    price: 392,
    imageUrl: "1.png",
    rating: 5,
  },
  {
    id: 2,
    name: "Ergonomic Chair",
    category: "Chair",
    price: 299,
    imageUrl: "2.png",
    rating: 4,
  },
  {
    id: 3,
    name: "Stylish Armchair",
    category: "Chair",
    price: 519,
    imageUrl: "3.png",
    rating: 3,
  },
  {
    id: 4,
    name: "Leather Recliner",
    category: "Chair",
    price: 921,
    imageUrl: "4.png",
    rating: 4,
  },
  
];
