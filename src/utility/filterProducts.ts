// utils/filterProducts.ts

import type { Product } from "../type/typeProducts";



export const filterProducts = (
  products: Product[],
  search: string,
  priceRange: [number, number]
) => {
  return products
    .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
    .filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);
};
