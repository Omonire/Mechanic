import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { getPart, type Part } from '../data/parts';
import { load, makeId, save } from '../lib/storage';

export type CartLine = { id: string; qty: number };

export type Booking = {
  id: string;
  serviceId: string;
  serviceName: string;
  price: number;
  name: string;
  phone: string;
  vehicle: string;
  date: string;
  time: string;
  place: 'workshop' | 'home';
  address: string;
  notes: string;
  createdAt: number;
};

export type Order = {
  id: string;
  lines: { id: string; name: string; price: number; qty: number }[];
  subtotal: number;
  delivery: number;
  total: number;
  customer: { name: string; email: string; phone: string; address: string; city: string; zip: string };
  createdAt: number;
};

export const FREE_DELIVERY_AT = 150;
export const DELIVERY_FEE = 12;

/** Demo delivery timeline: each step takes STEP_MS in real time. */
export const STEP_MS = 9000;
export const ORDER_STEPS = [
  { label: 'Order confirmed', detail: 'We received your order and payment.' },
  { label: 'Packed at warehouse', detail: 'Your parts are picked, checked and boxed.' },
  { label: 'Handed to courier', detail: 'The parcel left our depot.' },
  { label: 'Out for delivery', detail: 'A driver is on the way to you.' },
  { label: 'Delivered', detail: 'Parcel delivered. Enjoy the drive.' },
];

type StoreValue = {
  cart: CartLine[];
  cartCount: number;
  cartDetailed: { part: Part; qty: number }[];
  subtotal: number;
  delivery: number;
  total: number;
  addToCart: (id: string, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  bookings: Booking[];
  addBooking: (b: Omit<Booking, 'id' | 'createdAt'>) => Booking;
  orders: Order[];
  placeOrder: (customer: Order['customer']) => Order;
};

const StoreContext = createContext<StoreValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>(() => load<CartLine[]>('mech.cart', []));
  const [bookings, setBookings] = useState<Booking[]>(() => load<Booking[]>('mech.bookings', []));
  const [orders, setOrders] = useState<Order[]>(() => load<Order[]>('mech.orders', []));

  useEffect(() => save('mech.cart', cart), [cart]);
  useEffect(() => save('mech.bookings', bookings), [bookings]);
  useEffect(() => save('mech.orders', orders), [orders]);

  const addToCart = useCallback((id: string, qty = 1) => {
    setCart((prev) => {
      const found = prev.find((l) => l.id === id);
      if (found) return prev.map((l) => (l.id === id ? { ...l, qty: Math.min(99, l.qty + qty) } : l));
      return [...prev, { id, qty }];
    });
  }, []);

  const setQty = useCallback((id: string, qty: number) => {
    setCart((prev) =>
      qty <= 0 ? prev.filter((l) => l.id !== id) : prev.map((l) => (l.id === id ? { ...l, qty } : l)),
    );
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCart((prev) => prev.filter((l) => l.id !== id));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const cartDetailed = useMemo(
    () =>
      cart
        .map((l) => ({ part: getPart(l.id), qty: l.qty }))
        .filter((x): x is { part: Part; qty: number } => Boolean(x.part)),
    [cart],
  );

  const subtotal = useMemo(
    () => cartDetailed.reduce((sum, x) => sum + x.part.price * x.qty, 0),
    [cartDetailed],
  );

  const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_AT ? 0 : DELIVERY_FEE;
  const total = subtotal + delivery;
  const cartCount = useMemo(() => cart.reduce((n, l) => n + l.qty, 0), [cart]);

  const addBooking = useCallback((b: Omit<Booking, 'id' | 'createdAt'>) => {
    const booking: Booking = { ...b, id: makeId('BK'), createdAt: Date.now() };
    setBookings((prev) => [booking, ...prev]);
    return booking;
  }, []);

  const placeOrder = useCallback(
    (customer: Order['customer']) => {
      const lines = cartDetailed.map((x) => ({
        id: x.part.id,
        name: x.part.name,
        price: x.part.price,
        qty: x.qty,
      }));
      const order: Order = {
        id: makeId('MC'),
        lines,
        subtotal,
        delivery,
        total,
        customer,
        createdAt: Date.now(),
      };
      setOrders((prev) => [order, ...prev]);
      setCart([]);
      return order;
    },
    [cartDetailed, subtotal, delivery, total],
  );

  const value: StoreValue = {
    cart,
    cartCount,
    cartDetailed,
    subtotal,
    delivery,
    total,
    addToCart,
    setQty,
    removeFromCart,
    clearCart,
    bookings,
    addBooking,
    orders,
    placeOrder,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
