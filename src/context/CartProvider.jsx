import { useState } from "react";
import { CartContext } from "./CartContext";

const getBookPrice = (book) => Number(book.price.replace("$", ""));

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);

  const addItem = (book) => {
    setItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === book.id);

      if (existingItem) {
        return currentItems.map((item) =>
          item.id === book.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...currentItems, { ...book, quantity: 1 }];
    });
  };

  const removeItem = (bookId) => {
    setItems((currentItems) =>
      currentItems.filter((item) => item.id !== bookId)
    );
  };

  const updateQuantity = (bookId, quantity) => {
    if (quantity < 1) {
      removeItem(bookId);
      return;
    }

    setItems((currentItems) =>
      currentItems.map((item) =>
        item.id === bookId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const itemCount = items.reduce((total, item) => total + item.quantity, 0);
  const subtotal = items.reduce(
    (total, item) => total + getBookPrice(item) * item.quantity,
    0
  );
  const value = {
    addItem,
    clearCart,
    itemCount,
    items,
    removeItem,
    subtotal,
    updateQuantity,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
