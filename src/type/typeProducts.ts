// types.ts
export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  sku?: string;
  description?: string;
}

export interface CartItem extends Product {
  quantity: number;
}
