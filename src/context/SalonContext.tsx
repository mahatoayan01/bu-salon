import React, { createContext, useContext, useEffect, useState } from 'react';
import { type BookingStatus, type DemoBooking, SALON_DATA } from '../data/salonData';

export interface CartItem {
  id: string;
  name: string;
  duration: string;
  priceLabel: string;
  demoEstimate: number;
}

interface SalonContextValue {
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  bookings: DemoBooking[];
  addBooking: (booking: Omit<DemoBooking, 'id' | 'createdAt'>) => DemoBooking;
  updateBookingStatus: (id: string, status: BookingStatus) => void;
  isOwnerLoggedIn: boolean;
  loginOwner: (email: string, pin: string) => boolean;
  logoutOwner: () => void;
}

const SalonContext = createContext<SalonContextValue | undefined>(undefined);

const BOOKINGS_STORAGE_KEY = 'bu_salon_demo_bookings_v1';
const OWNER_AUTH_KEY = 'bu_salon_demo_owner_auth_v1';

export const SalonProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [bookings, setBookings] = useState<DemoBooking[]>(() => {
    try {
      const saved = localStorage.getItem(BOOKINGS_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage errors
    }
    return SALON_DATA.initialDemoBookings;
  });

  const [isOwnerLoggedIn, setIsOwnerLoggedIn] = useState<boolean>(() => {
    try {
      return localStorage.getItem(OWNER_AUTH_KEY) === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // ignore
    }
  }, [bookings]);

  const addToCart = (item: CartItem) => {
    setCart((prev) => (prev.some((x) => x.id === item.id) ? prev : [...prev, item]));
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((x) => x.id !== id));
  };

  const clearCart = () => setCart([]);

  const addBooking = (booking: Omit<DemoBooking, 'id' | 'createdAt'>): DemoBooking => {
    const newBooking: DemoBooking = {
      ...booking,
      id: `BK-${Math.floor(2023 + Math.random() * 7900)}`,
      createdAt: new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    };
    setBookings((prev) => [newBooking, ...prev]);
    return newBooking;
  };

  const updateBookingStatus = (id: string, status: BookingStatus) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
  };

  const loginOwner = (email: string, pin: string): boolean => {
    const ok =
      email.trim().toLowerCase() === SALON_DATA.demoOwnerAuth.email.toLowerCase() &&
      pin.trim() === SALON_DATA.demoOwnerAuth.pin;
    if (ok) {
      setIsOwnerLoggedIn(true);
      try {
        localStorage.setItem(OWNER_AUTH_KEY, 'true');
      } catch {
        // ignore
      }
    }
    return ok;
  };

  const logoutOwner = () => {
    setIsOwnerLoggedIn(false);
    try {
      localStorage.removeItem(OWNER_AUTH_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <SalonContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        bookings,
        addBooking,
        updateBookingStatus,
        isOwnerLoggedIn,
        loginOwner,
        logoutOwner,
      }}
    >
      {children}
    </SalonContext.Provider>
  );
};

export const useSalon = () => {
  const ctx = useContext(SalonContext);
  if (!ctx) throw new Error('useSalon must be used inside SalonProvider');
  return ctx;
};
