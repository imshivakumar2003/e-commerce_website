import { createContext, useContext, useMemo, useReducer } from 'react';
import type { ReactNode } from 'react';
import type { CartItem, Product } from '../types';

type CartState = {
  items: CartItem[];
};

type CartAction =
  | { type: 'add'; product: Product }
  | { type: 'remove'; productId: string }
  | { type: 'increment'; productId: string }
  | { type: 'decrement'; productId: string }
  | { type: 'clear' };

type CartContextValue = CartState & {
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  increment: (productId: string) => void;
  decrement: (productId: string) => void;
  clearCart: () => void;
  itemCount: number;
  subtotal: number;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'add': {
      const existing = state.items.find((item) => item.product.id === action.product.id);
      if (existing) {
        return {
          items: state.items.map((item) =>
            item.product.id === action.product.id ? { ...item, quantity: item.quantity + 1 } : item
          )
        };
      }
      return { items: [...state.items, { product: action.product, quantity: 1 }] };
    }
    case 'remove':
      return { items: state.items.filter((item) => item.product.id !== action.productId) };
    case 'increment':
      return {
        items: state.items.map((item) =>
          item.product.id === action.productId ? { ...item, quantity: item.quantity + 1 } : item
        )
      };
    case 'decrement':
      return {
        items: state.items
          .map((item) => (item.product.id === action.productId ? { ...item, quantity: item.quantity - 1 } : item))
          .filter((item) => item.quantity > 0)
      };
    case 'clear':
      return { items: [] };
    default:
      return state;
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });
  const itemCount = state.items.reduce((total, item) => total + item.quantity, 0);
  const subtotal = state.items.reduce((total, item) => total + item.product.price * item.quantity, 0);

  const value = useMemo<CartContextValue>(
    () => ({
      ...state,
      addToCart: (product) => dispatch({ type: 'add', product }),
      removeFromCart: (productId) => dispatch({ type: 'remove', productId }),
      increment: (productId) => dispatch({ type: 'increment', productId }),
      decrement: (productId) => dispatch({ type: 'decrement', productId }),
      clearCart: () => dispatch({ type: 'clear' }),
      itemCount,
      subtotal
    }),
    [state, itemCount, subtotal]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used inside CartProvider');
  return context;
}
