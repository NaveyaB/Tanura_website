export type Category = "Breads" | "Cakes" | "Pastries" | "Cookies";

export interface Product {
  id: number;
  name: string;
  price: number;
  oldPrice?: number;
  category: Category;
  image: string;
}

// Unga photos-a public/images/ folder la indha names la podunga
const img = (file: string) => `/images/${file}.jpg`;

export const products: Product[] = [
  { id: 1, name: "Vanilla Sponge Cake", price: 450, category: "Cakes", image: img("vanilla-cake") },
  { id: 2, name: "Fudge Brownies (6 pcs)", price: 320, oldPrice: 400, category: "Pastries", image: img("brownies") },
  { id: 3, name: "Butter Croissant (4 pcs)", price: 280, category: "Pastries", image: img("croissant") },
  { id: 4, name: "Almond Tea Cake", price: 380, category: "Cakes", image: img("almond-cake") },
  { id: 5, name: "Oat Raisin Cookies", price: 220, category: "Cookies", image: img("oat-cookies") },
  { id: 6, name: "Double Choco Cookies", price: 250, category: "Cookies", image: img("choco-cookies") },
  { id: 7, name: "Garlic Herb Loaf", price: 160, oldPrice: 200, category: "Breads", image: img("garlic-loaf") },
  { id: 8, name: "Milk Bread", price: 70, category: "Breads", image: img("milk-bread") },
];

export const bundle: Product[] = [
  { id: 101, name: "Herb Focaccia", price: 240, category: "Breads", image: img("focaccia") },
  { id: 102, name: "Almond Biscotti", price: 290, category: "Cookies", image: img("biscotti") },
  { id: 103, name: "Cinnamon Rolls", price: 260, category: "Pastries", image: img("cinnamon-rolls") },
];

export const freshPicks: Product[] = [
  { id: 201, name: "Red Velvet Cake", price: 550, category: "Cakes", image: img("red-velvet") },
  { id: 202, name: "Chocolate Cupcakes", price: 300, category: "Cakes", image: img("choco-cupcakes") },
  { id: 203, name: "Butter Biscuits", price: 180, oldPrice: 220, category: "Cookies", image: img("butter-biscuits") },
  { id: 204, name: "Choco Chip Cookies", price: 230, category: "Cookies", image: img("choco-chip") },
  { id: 205, name: "Fruit Danish", price: 140, category: "Pastries", image: img("danish") },
];

export const categories = [
  { title: "Cakes & Pastries", image: img("cat-cakes"), wide: false },
  { title: "Cookies & Biscuits", image: img("cat-cookies"), wide: true },
  { title: "Cupcakes", image: img("cat-cupcakes"), wide: false },
];
