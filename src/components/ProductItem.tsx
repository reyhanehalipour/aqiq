import type { Product } from "../type/typeProducts";
import Button from "./Button";

interface Props {
  product: Product;
  addToCart: (product: Product) => void;
}

export default function ProductItem({ product, addToCart }: Props) {
  return (
    <div
      className="
         w-3/4 h-[400px] shadow-2xl rounded-lg bg-gray-100 flex flex-col items-center justify-center p-2

      "
    >
      {/* تصویر محصول */}
      <div className="w-full  bg h-56 bg-gray-100 flex items-center justify-center overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="object-contain w-4/4 h-[150px]"
        />
      </div>

      {/* محتوا */}
      <div className="p-6 flex flex-col flex-1">
        <h2 className="text-xl font-bold mb-2 text-gray-800">{product.name}</h2>
        <p className="text-gray-600 font-semibold mb-4">
          Price: ${product.price}
        </p>

        {/* دکمه Add to Cart */}
        <Button label={" Add to Cart"} onClick={() => addToCart(product)} />
      </div>
    </div>
  );
}
