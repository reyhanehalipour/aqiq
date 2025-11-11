import { useEffect, useState } from "react";
import type { CartItem } from "../type/typeProducts";
import Button from "./Button";

interface Props {
  cart: CartItem[];
  updateCartItem: (id: number, quantity: number) => void;
  total: number;
  onClose: () => void;
}

export default function CartModal({
  cart,
  updateCartItem,
  total,
  onClose,
}: Props) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(() => {
      onClose();
    }, 300);
  };

  const removeItem = (id: number) => {
    updateCartItem(id, 0); // با quantity صفر آیتم حذف می‌شود
  };

  return (
    <div
      className={`fixed inset-0 flex justify-center items-start pt-20 z-50 transition-opacity duration-300 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        className={`bg-white p-6 w-11/12 md:w-1/2 rounded-2xl shadow-2xl border border-gray-200 transform transition-transform duration-300 ${
          isVisible ? "translate-y-0" : "-translate-y-10"
        }`}
      >
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Shopping Cart</h2>
        {cart.length === 0 ? (
          <p className="text-gray-500 text-center">Your cart is empty 😢</p>
        ) : (
          cart.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center mb-3 p-2 rounded hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center gap-2">
                <span className="text-gray-700 font-medium">{item.name}</span>
                <img src={item.image} className="w-[40px] h-[50px]" />
              </div>
              <input
                type="number"
                min={1}
                value={item.quantity}
                className="border px-2 py-1 w-16 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                onChange={(e) =>
                  updateCartItem(item.id, Number(e.target.value))
                }
              />
              <span className="text-gray-700 font-semibold">
                ${item.price * item.quantity}
              </span>
              <button
                className="text-red-500 font-bold px-2 py-1 hover:text-red-700"
                onClick={() => removeItem(item.id)}
              >
                ×
              </button>
            </div>
          ))
        )}
        <h3 className="mt-6 text-xl font-semibold text-gray-900">
          Total: ${total}
        </h3>
        <Button label={" Close"} onClick={handleClose} />
      </div>
    </div>
  );
}
