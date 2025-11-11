// App.tsx
import { useState } from "react";
import ProductList from "./components/ProductList";
import Filters from "./components/Filters";
import SearchBar from "./components/SearchBar";
import CartModal from "./components/CartModal";
import Button from "./components/Button";
import { useCart } from "./hook/useCard";
import { filterProducts } from "./utility/filterProducts";
import type { Product } from "./type/typeProducts";
import { useProducts } from "./hook/useProduct";


export default function App() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 2000]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const { cart, addToCart, updateCartItem, totalAmount } = useCart();

  // گرفتن محصولات با React Query
  const { data, isLoading } = useProducts(page, 20);

  // اطمینان از اینکه products همیشه Product[] باشد
   //@ts-ignore
  const products: Product[] = data ?? [];

  // فیلتر کردن محصولات بر اساس سرچ و رنج قیمت
  const filteredProducts = filterProducts(products, search, priceRange);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Product Store</h1>

      {/* جستجو، فیلتر و دکمه سبد خرید */}
      <div className="flex gap-4 mb-4">
        <SearchBar search={search} setSearch={setSearch} />
        <Filters priceRange={priceRange} setPriceRange={setPriceRange} />
        <Button
          label={`View Cart (${cart.length})`}
          onClick={() => setIsCartOpen(true)}
        />
      </div>

      {/* نمایش محصولات یا پیام Loading */}
      {isLoading ? (
        <p>Loading products...</p>
      ) : (
        <ProductList products={filteredProducts} addToCart={addToCart} />
      )}

      {/* Pagination */}
      <div className="flex gap-2 mt-4">
        <Button
          label="Previous"
          onClick={() => setPage((p) => Math.max(p - 1, 1))}
          disabled={page === 1}
        />
        <Button
          label="Next"
          onClick={() => setPage((p) => p + 1)}
        />
      </div>

      {/* سبد خرید */}
      {isCartOpen && (
        <CartModal
          cart={cart}
          updateCartItem={updateCartItem}
          total={totalAmount}
          onClose={() => setIsCartOpen(false)}
        />
      )}
    </div>
  );
}
