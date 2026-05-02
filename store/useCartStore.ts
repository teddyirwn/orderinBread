import { create } from "zustand";
import { persist } from "zustand/middleware";
type Product = {
  id: string;
  name: string;
  price: number;
  type: string;
  description: string;
  imageUrl: string;
};

type CartItem = Product & {
  quantity: number;
};

type CartStore = {
  cart: CartItem[];

  addToCart: (product: Product, quantity?: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
};

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      cart: [],

      addToCart: (product, qty = 1) =>
        set((state) => {
          const existingItem = state.cart.find(
            (item) => item.id === product.id,
          );

          if (existingItem) {
            return {
              cart: state.cart.map((item) =>
                item.id === product.id
                  ? { ...item, quantity: (item.quantity += qty) }
                  : item,
              ),
            };
          }
          // console.log("Product to add:", state.cart, product);

          const newItem = [...state.cart, { ...product, quantity: qty }];
          console.log("Adding to cart:", newItem);
          return {
            cart: newItem,
          };
        }),

      removeFromCart: (productId) =>
        set((state) => ({
          cart: state.cart.filter((item) => item.id !== productId),
        })),

      updateQuantity: (productId, quantity) =>
        set((state) => ({
          cart: state.cart.map((item) =>
            item.id === productId ? { ...item, quantity } : item,
          ),
        })),

      clearCart: () => set({ cart: [] }),
    }),
    { name: "cart-storage" },
  ),
);
