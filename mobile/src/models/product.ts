export type ProductVariant = {
  sku: string;
  stock: number;
  [key: string]: any;
};

export type Product = {
  id: string;
  title: string;
  description?: string;
  price: number; // smallest currency unit
  currency: string;
  categoryId: string;
  images?: string[];
  variants?: ProductVariant[];
  rating?: number;
  totalReviews?: number;
  specs?: Record<string, any>;
};

