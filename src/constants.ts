import { Product, Sale } from "./types";

export const SAMPLE_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Summit X1 Mountain Bike",
    category: "Mountain",
    price: 1299.99,
    stock: 12,
    minStock: 5,
    image: "https://picsum.photos/seed/mtb1/400/400",
  },
  {
    id: "2",
    name: "AeroStream Road Racer",
    category: "Road",
    price: 2499.00,
    stock: 4,
    minStock: 3,
    image: "https://picsum.photos/seed/road1/400/400",
  },
  {
    id: "3",
    name: "CityGlide Hybrid",
    category: "Urban",
    price: 799.50,
    stock: 1,
    minStock: 5,
    image: "https://picsum.photos/seed/hybrid1/400/400",
  },
  {
    id: "4",
    name: "VoltE Pro Electric Bike",
    category: "Electric",
    price: 3499.99,
    stock: 8,
    minStock: 4,
    image: "https://picsum.photos/seed/ebike1/400/400",
  },
  {
    id: "5",
    name: "TrailBlazer Kids Bike",
    category: "Kids",
    price: 249.00,
    stock: 25,
    minStock: 10,
    image: "https://picsum.photos/seed/kids1/400/400",
  },
  {
    id: "6",
    name: "GravelKing Adventure",
    category: "Gravel",
    price: 1899.00,
    stock: 0,
    minStock: 2,
    image: "https://picsum.photos/seed/gravel1/400/400",
  },
  {
    id: "7",
    name: "Classic Cruiser",
    category: "Urban",
    price: 450.00,
    stock: 60,
    minStock: 10,
    image: "https://picsum.photos/seed/cruiser1/400/400",
    discount: 15,
  }
];

export const REVENUE_DATA = [
  { name: "Mon", revenue: 12500 },
  { name: "Tue", revenue: 15200 },
  { name: "Wed", revenue: 14800 },
  { name: "Thu", revenue: 18100 },
  { name: "Fri", revenue: 17900 },
  { name: "Sat", revenue: 22200 },
  { name: "Sun", revenue: 20800 },
];

export const SALES_SUMMARY: Sale[] = [
  { id: "1", date: "2026-03-24", amount: 8250.50, items: 5 },
  { id: "2", date: "2026-03-23", amount: 12100.00, items: 8 },
  { id: "3", date: "2026-03-22", amount: 9850.75, items: 6 },
];
