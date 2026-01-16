import type { Product } from "@/types/product";
import { useState } from "react";
import { CartContext } from "./CartContext";

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [cartProduct, setCartProduct] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  const addToCart = (product: Product) => {
    setLoading(true);
    setCartProduct((prev) => {
      const inCart = prev.find((item) => item.id === product.id);
      if (inCart) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    setTimeout(() => {
      setLoading(false);
    }, 500);
  };

  const updateCartQty = (id: number, qty: number) => {
    setLoading(true);
    setCartProduct((prev) =>
      prev.map((product) => (product.id === id ? { ...product, qty } : product))
    );
    setTimeout(() => {
      setLoading(false);
    }, 500);
  };

  const removeProductCart = (id: number) => {
    setCartProduct((prev) => prev.filter((product) => product.id !== id));
  };
  return (
    <CartContext.Provider
      value={{
        addToCart,
        updateCartQty,
        removeProductCart,
        cartProduct,
        loading,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
