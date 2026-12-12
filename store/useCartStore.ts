import { CartItem, Product } from "@/types/general-types";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface CartState {
  cart: CartItem[];
  addToCart: (product: Product, quantity: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  removeFromCart: (id: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      cart: [],
      isCartOpen: false,
      openCart: () => set({ isCartOpen: true }),
      closeCart: () => set({ isCartOpen: false }),
      addToCart: (product, quantity) => {
        set((state) => {
          const existingItem = state.cart.find(
            (item) => item.id === product.id,
          );
          if(existingItem){
            const updateCart = state.cart.map((item)=>{
                if (item.id === product.id){
                    return{
                        ...item,
                        quantity: item.quantity + quantity,
                    };
                }
                return item;
            });
            return {cart: updateCart}
          };
          const newItem = { ...product,quantity };
          return {
            cart: [...state.cart, newItem],
          };
        });
      },
      updateQuantity: (id, quantity) => {
        set((state) => ({
          cart: state.cart.map((item) =>
            item.id === id ? { ...item, quantity } : item,
          ),
        }));
      },
      removeFromCart: (id) => {
        set((state) => ({
          cart: state.cart.filter((item) => item.id !== id),
        }));
      },
      clearCart: () => set({ cart: [] }),
    }),
    {
      name: "cart",
      // Only save the cart items, not whether the drawer is open
      partialize: (state) => ({ cart: state.cart }),
    },
  ),
);
