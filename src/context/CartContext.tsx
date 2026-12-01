import { createContext, useEffect, useState } from "react";
import type { ChildrenProp, ProductsItem } from "../types/types";

type CartItemType = {
  id: number | string;
  qty: number;
};

type CartContextType = {
  cartItems: CartItemType[];
  increaseProductQty: (productId: number | string) => void;
  decreaseProductQty: (productId: number | string) => void;
  getProductQty: (productId: number | string) => number;
  removeAllProductQtys: (productId: number | string) => void;
  totalQty: number;
  totalPrice: number;
  totalOriginalPrice: number;
};

export const CartContext = createContext<CartContextType>({} as CartContextType);

export function CartContextProvider({ children }: ChildrenProp) {
  const [cartItems, setCartItems] = useState<CartItemType[]>(() => {
    const storedValue = localStorage.getItem("cartItems");

    return storedValue === null ? [] : JSON.parse(storedValue);
  });
  const [products, setProducts] = useState<ProductsItem[]>([]);

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(`https://tech-market-nrux.onrender.com/products`);
        const result = await response.json();
        setProducts(result);
      } catch (error) {
        console.error(error);
      }
    };

    fetchProducts();
  }, []);

  const increaseProductQty = (productId: number | string) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === productId);

      if (existingItem) return prevItems.map((item) => (item.id === productId ? { ...item, qty: item.qty + 1 } : item));

      return [...prevItems, { id: productId, qty: 1 }];
    });
  };

  const decreaseProductQty = (productId: number | string) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === productId);

      if (!existingItem) return prevItems;
      if (existingItem.qty === 1) return prevItems.filter((item) => item.id !== productId);

      return prevItems.map((item) => (item.id === productId ? { ...item, qty: item.qty - 1 } : item));
    });
  };

  const removeAllProductQtys = (productId: number | string) => setCartItems((prevItems) => prevItems.filter((item) => item.id !== productId));

  const getProductQty = (productId: number | string) => cartItems.find((item) => item.id === productId)?.qty || 0;

  const totalQty = cartItems.reduce((total, item) => total + item.qty, 0);

  const totalOriginalPrice = cartItems.reduce((total, item) => {
    const product = products.find((p) => p.id === item.id);

    if (!product) return total;

    return total + product.price * item.qty;
  }, 0);

  const totalPrice = cartItems.reduce((total, item) => {
    const product = products.find((p) => p.id === item.id);

    if (!product) return total;

    const finalPrice = product.price - (product.price * product.discount) / 100;

    return total + finalPrice * item.qty;
  }, 0);

  return (
    <CartContext.Provider
      value={{ cartItems, increaseProductQty, decreaseProductQty, getProductQty, removeAllProductQtys, totalQty, totalOriginalPrice, totalPrice }}
    >
      {children}
    </CartContext.Provider>
  );
}
