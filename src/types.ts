export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  minStock: number;
  image: string;
  expiryDate?: string;
  discount?: number;
}

export interface Sale {
  id: string;
  date: string;
  amount: number;
  items: number;
}

export interface BillItem {
  productId: string;
  quantity: number;
  price: number;
  name: string;
}

export interface Bill {
  id: string;
  date: string;
  items: BillItem[];
  subtotal: number;
  tax: number;
  total: number;
  customerName?: string;
}
