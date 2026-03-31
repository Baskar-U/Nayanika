import React, { createContext, useContext, useState, useEffect } from "react";
import { Product } from "@/lib/data";

export interface CartItem extends Product {
  quantity: number;
  size: string;
}

export type OrderStatus = "placed" | "processing" | "shipped" | "delivered";

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  date: string;
  status: OrderStatus;
  customerName: string;
  address: string;
  estimatedDelivery: string;
}

interface ShopContextType {
  cart: CartItem[];
  wishlist: string[];
  orders: Order[];
  addToCart: (product: Product, size: string) => void;
  removeFromCart: (productId: string, size: string) => void;
  updateQuantity: (productId: string, size: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  placeOrder: (customerName: string, address: string) => Order;
  cartTotal: number;
  cartCount: number;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export function ShopProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("nayanika_cart");
      const savedWishlist = localStorage.getItem("nayanika_wishlist");
      const savedOrders = localStorage.getItem("nayanika_orders");
      if (savedCart) setCart(JSON.parse(savedCart));
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
      if (savedOrders) setOrders(JSON.parse(savedOrders));
    } catch (e) {
      console.error("Failed to load shop state from local storage", e);
    }
  }, []);

  // Save to localStorage on change
  useEffect(() => {
    localStorage.setItem("nayanika_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("nayanika_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem("nayanika_orders", JSON.stringify(orders));
  }, [orders]);

  const addToCart = (product: Product, size: string) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id && item.size === size);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id && item.size === size
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1, size }];
    });
  };

  const removeFromCart = (productId: string, size: string) => {
    setCart((prev) => prev.filter((item) => !(item.id === productId && item.size === size)));
  };

  const updateQuantity = (productId: string, size: string, quantity: number) => {
    if (quantity < 1) return;
    setCart((prev) =>
      prev.map((item) =>
        item.id === productId && item.size === size ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  const placeOrder = (customerName: string, address: string): Order => {
    const now = new Date();
    const estimated = new Date(now);
    estimated.setDate(estimated.getDate() + 7);

    const order: Order = {
      id: `NYN-${Date.now().toString().slice(-6)}`,
      items: [...cart],
      total: cart.reduce((t, i) => t + i.price * i.quantity, 0),
      date: now.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
      status: "placed",
      customerName,
      address,
      estimatedDelivery: estimated.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
    };

    setOrders((prev) => [order, ...prev]);
    clearCart();
    return order;
  };

  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  return (
    <ShopContext.Provider
      value={{
        cart,
        wishlist,
        orders,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        isInWishlist,
        placeOrder,
        cartTotal,
        cartCount,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const context = useContext(ShopContext);
  if (context === undefined) {
    throw new Error("useShop must be used within a ShopProvider");
  }
  return context;
}
