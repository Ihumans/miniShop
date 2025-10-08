import { createContext, useContext, useState } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cartData, setCartData] = useState([]);

  const addToCart = (product) => {
    setCartData((prev) => {
      if (prev.find((item) => item.id === product.id)) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prev, { ...product, quantity: 1 }];
      }
    });
  };
  const decrease = (id) => {
    setCartData((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCartData((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => setCartData([]);

  return (
    <CartContext
      value={{
        cartData,
        addToCart,
        removeFromCart,
        decrease,
        clearCart,
      }}
    >
      {children}
    </CartContext>
  );
}

export const useCart = () => useContext(CartContext);
