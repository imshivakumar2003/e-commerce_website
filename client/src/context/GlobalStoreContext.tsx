import { createContext, useContext, useMemo, useReducer } from 'react';
import type { ReactNode } from 'react';
import { customers as initialCustomers, adminOrders, payments as initialPayments } from '../data/admin';
import { products as initialProducts } from '../data/products';
import type { AdminOrder, CartItem, Customer, DeliveryStatus, Payment, Product, RegistrationPayload } from '../types';

type GlobalStoreState = {
  products: Product[];
  users: Customer[];
  orders: AdminOrder[];
  payments: Payment[];
  cart: CartItem[];
};

type GlobalStoreAction =
  | { type: 'addProduct'; product: Product }
  | { type: 'updateProduct'; product: Product }
  | { type: 'updateStock'; productId: string; stock: number }
  | { type: 'updateOrderStatus'; orderId: string; status: DeliveryStatus }
  | { type: 'registerUser'; payload: RegistrationPayload }
  | { type: 'addToCart'; product: Product }
  | { type: 'removeFromCart'; productId: string }
  | { type: 'incrementCart'; productId: string }
  | { type: 'decrementCart'; productId: string }
  | { type: 'clearCart' };

type GlobalStoreValue = GlobalStoreState & {
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (product: Product) => void;
  updateStock: (productId: string, stock: number) => void;
  updateOrderStatus: (orderId: string, status: DeliveryStatus) => void;
  registerUser: (payload: RegistrationPayload) => Customer;
  addToCart: (product: Product) => boolean;
  removeFromCart: (productId: string) => void;
  increment: (productId: string) => void;
  decrement: (productId: string) => void;
  clearCart: () => void;
  itemCount: number;
  subtotal: number;
};

const GlobalStoreContext = createContext<GlobalStoreValue | undefined>(undefined);

const initialState: GlobalStoreState = {
  products: initialProducts,
  users: initialCustomers,
  orders: adminOrders,
  payments: initialPayments,
  cart: []
};

function reducer(state: GlobalStoreState, action: GlobalStoreAction): GlobalStoreState {
  switch (action.type) {
    case 'addProduct':
      return { ...state, products: [action.product, ...state.products] };
    case 'updateProduct':
      return { ...state, products: state.products.map((product) => (product.id === action.product.id ? action.product : product)) };
    case 'updateStock':
      return {
        ...state,
        products: state.products.map((product) => (product.id === action.productId ? { ...product, stock: action.stock } : product))
      };
    case 'updateOrderStatus':
      return {
        ...state,
        orders: state.orders.map((order) => (order.id === action.orderId ? { ...order, status: action.status } : order))
      };
    case 'registerUser': {
      const user: Customer = {
        id: `CUS-${Date.now()}`,
        name: action.payload.fullName,
        email: action.payload.email,
        phone: action.payload.mobile,
        mobile: action.payload.mobile,
        state: action.payload.state,
        district: action.payload.district,
        taluk: action.payload.taluk,
        area: action.payload.area,
        pincode: action.payload.pincode,
        address: action.payload.address,
        totalOrders: 0
      };
      return { ...state, users: [user, ...state.users] };
    }
    case 'addToCart': {
      if (action.product.stock <= 0) return state;
      const existing = state.cart.find((item) => item.product.id === action.product.id);
      if (existing && existing.quantity >= action.product.stock) return state;
      return {
        ...state,
        cart: existing
          ? state.cart.map((item) => (item.product.id === action.product.id ? { ...item, quantity: item.quantity + 1 } : item))
          : [...state.cart, { product: action.product, quantity: 1 }]
      };
    }
    case 'removeFromCart':
      return { ...state, cart: state.cart.filter((item) => item.product.id !== action.productId) };
    case 'incrementCart':
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.product.id === action.productId && item.quantity < item.product.stock ? { ...item, quantity: item.quantity + 1 } : item
        )
      };
    case 'decrementCart':
      return {
        ...state,
        cart: state.cart
          .map((item) => (item.product.id === action.productId ? { ...item, quantity: item.quantity - 1 } : item))
          .filter((item) => item.quantity > 0)
      };
    case 'clearCart':
      return { ...state, cart: [] };
    default:
      return state;
  }
}

export function GlobalStoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const itemCount = state.cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = state.cart.reduce((total, item) => total + item.product.price * item.quantity, 0);

  const value = useMemo<GlobalStoreValue>(
    () => ({
      ...state,
      itemCount,
      subtotal,
      addProduct: (product) => dispatch({ type: 'addProduct', product: { ...product, id: `prd-${Date.now()}` } }),
      updateProduct: (product) => dispatch({ type: 'updateProduct', product }),
      updateStock: (productId, stock) => dispatch({ type: 'updateStock', productId, stock }),
      updateOrderStatus: (orderId, status) => dispatch({ type: 'updateOrderStatus', orderId, status }),
      registerUser: (payload) => {
        const user = {
          id: `CUS-${Date.now()}`,
          name: payload.fullName,
          email: payload.email,
          phone: payload.mobile,
          mobile: payload.mobile,
          state: payload.state,
          district: payload.district,
          taluk: payload.taluk,
          area: payload.area,
          pincode: payload.pincode,
          address: payload.address,
          totalOrders: 0
        };
        dispatch({ type: 'registerUser', payload });
        return user;
      },
      addToCart: (product) => {
        if (product.stock <= 0) return false;
        dispatch({ type: 'addToCart', product });
        return true;
      },
      removeFromCart: (productId) => dispatch({ type: 'removeFromCart', productId }),
      increment: (productId) => dispatch({ type: 'incrementCart', productId }),
      decrement: (productId) => dispatch({ type: 'decrementCart', productId }),
      clearCart: () => dispatch({ type: 'clearCart' })
    }),
    [state, itemCount, subtotal]
  );

  return <GlobalStoreContext.Provider value={value}>{children}</GlobalStoreContext.Provider>;
}

export function useGlobalStore() {
  const context = useContext(GlobalStoreContext);
  if (!context) throw new Error('useGlobalStore must be used inside GlobalStoreProvider');
  return context;
}
