export type Product = {
  id: string;
  name: string;
  price: number;
  imageUri?: string;
  note?: string;
  createdAt: string;
  updatedAt: string;
};

export type SaleItem = {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
};

export type Sale = {
  id: string;
  createdAt: string;
  items: SaleItem[];
  total: number;
};

export type TopProduct = {
  productId: string;
  productName: string;
  quantity: number;
  total: number;
};

export type DayClosure = {
  dateKey: string;
  generatedAt: string;
  totalSales: number;
  totalCash: number;
  salesCount: number;
  topProducts: TopProduct[];
};

export type AppState = {
  products: Product[];
  sales: Sale[];
  dayClosures: DayClosure[];
};

export type ProductDraft = {
  id?: string;
  name: string;
  price: string;
  imageUri?: string;
  note?: string;
};