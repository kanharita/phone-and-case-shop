import React, { createContext, useContext, useMemo, useState } from "react";
import { products as initialProducts } from "../data/products";

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [products] = useState(initialProducts);
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("phoneShopUser")) || null;
    } catch {
      return null;
    }
  });

  const addToCart = (product) => {
    setCart((current) => {
      const found = current.find((item) => item.id === product.id);
      if (found) {
        return current.map((item) =>
          item.id === product.id ? { ...item, qty: Math.min(item.qty + 1, product.stock) } : item
        );
      }
      return [...current, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => setCart((current) => current.filter((item) => item.id !== id));

  const updateQty = (id, qty) => {
    if (qty <= 0) return removeFromCart(id);
    setCart((current) => current.map((item) => item.id === id ? { ...item, qty: Math.min(qty, item.stock) } : item));
  };

  const login = (email, password) => {
    if (!email || !password) return { ok: false, message: "Please enter email and password." };
    const demoUsers = [
      { email: "customer@shop.com", password: "123456", name: "Demo Customer", role: "customer" },
      { email: "admin@shop.com", password: "admin123", name: "Shop Admin", role: "admin" }
    ];
    const found = demoUsers.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!found) return { ok: false, message: "Invalid email or password. Try the demo account below." };
    const safeUser = { email: found.email, name: found.name, role: found.role };
    localStorage.setItem("phoneShopUser", JSON.stringify(safeUser));
    setUser(safeUser);
    return { ok: true, user: safeUser };
  };

  const logout = () => {
    localStorage.removeItem("phoneShopUser");
    setUser(null);
  };

  const value = useMemo(() => ({
    products, cart, user, addToCart, removeFromCart, updateQty, login, logout,
    cartCount: cart.reduce((sum, item) => sum + item.qty, 0),
    cartTotal: cart.reduce((sum, item) => sum + item.price * item.qty, 0)
  }), [products, cart, user]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used inside StoreProvider");
  return context;
}