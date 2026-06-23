export interface Product {
  _id?: string;
  productId?: string;
  name: string;
  price: number;
  imageUrl: string;
  category?: string;
  rating?: number;
  sold?: number;
  stock?: number;
  discount?: number;
  location?: string;
  quantity?: number;
}
