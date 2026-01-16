import type { Product } from "@/types/product";
import { createContext } from "react";

export interface CartContextType {
  cartProduct: Product[];
  addToCart: (products: Product) => void;
  updateCartQty: (id: number, qty: number) => void;
  removeProductCart: (id: number) => void;
  loading: boolean;
}

export const CartContext = createContext<CartContextType | undefined>(
  undefined
);
