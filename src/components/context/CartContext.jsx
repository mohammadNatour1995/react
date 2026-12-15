import React, { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

export default function CartProvider({ children }) {
  //favorits
  const [favorits, setFavorits] = useState(() => {
    const saveFavorits = localStorage.getItem("favoritsItems");
    return saveFavorits ? JSON.parse(saveFavorits) : [];
  });

  const removeFavorits = (id) => {
    setFavorits((prevItems) => prevItems.filter((item) => item.id !== id));
  };
  const addToFavorits = (item) => {
    setFavorits((prevItems) => {
      if (prevItems.some((i) => i.id === item.id)) return prevItems;
      return [...prevItems, item];
    });
  };

  useEffect(() => {
    localStorage.setItem("favoritsItems", JSON.stringify(favorits));
  }, [favorits]);

  //cart
  const [cartItems, setCartItems] = useState(() => {
    const saveCart = localStorage.getItem("cartItems");
    return saveCart ? JSON.parse(saveCart) : [];
  });

  const increaseQuantity = (id) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  };

  const decressQuantity = (id) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item,
      ),
    );
  };

  const removeFromCart = (id) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };
  const addToCart = (item) => {
    setCartItems((prevItems) => [...prevItems, { ...item, quantity: 1 }]);
  };

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        increaseQuantity,
        decressQuantity,
        removeFromCart,
        addToFavorits,
        removeFavorits,
        favorits,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
