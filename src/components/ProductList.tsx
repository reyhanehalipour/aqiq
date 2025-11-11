
import type { Product } from "../type/typeProducts";
import ProductItem from "./ProductItem";

interface Props {
  products: Product[]; // آرایه محصولات
  addToCart: (product: Product) => void;
}

export default function ProductList({ products, addToCart }: Props) {
  return (
    <div className="grid grid-cols-4 sm:grid-cols-2  md:grid-cols-3 gap-6">
      {products.map((product) => (
        <ProductItem key={product.id} product={product} addToCart={addToCart} />
      ))}
    </div>
  );
}
