'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const CART_STORAGE_KEY = 'vivero-la-emilia-cart';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem(CART_STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setItems(parsed);
        }
      } catch (error) {
        window.localStorage.removeItem(CART_STORAGE_KEY);
      }
    }
    setIsReady(true);
  }, []);

  useEffect(() => {
    if (!isReady) return;
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  }, [items, isReady]);

  const addItem = (planta) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.id === planta.id);
      if (existing) {
        return prev.map((item) =>
          item.id === planta.id ? { ...item, cantidad: item.cantidad + 1 } : item
        );
      }

      return [
        ...prev,
        {
          id: planta.id,
          nombre: planta.nombre,
          categoria: planta.categoria,
          imagen_url: planta.imagen_url,
          precio_efectivo: planta.precio_efectivo ?? 0,
          precio_tarjeta: planta.precio_tarjeta ?? 0,
          cantidad: 1,
        },
      ];
    });
  };

  const removeItem = (plantaId) => {
    setItems((prev) => prev.filter((item) => item.id !== plantaId));
  };

  const updateQuantity = (plantaId, cantidad) => {
    if (cantidad < 1) {
      removeItem(plantaId);
      return;
    }

    setItems((prev) =>
      prev.map((item) => (item.id === plantaId ? { ...item, cantidad } : item))
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const totals = useMemo(() => {
    const totalItems = items.reduce((acc, item) => acc + item.cantidad, 0);
    const subtotalEfectivo = items.reduce(
      (acc, item) => acc + item.precio_efectivo * item.cantidad,
      0
    );
    const subtotalTarjeta = items.reduce(
      (acc, item) => acc + item.precio_tarjeta * item.cantidad,
      0
    );

    return { totalItems, subtotalEfectivo, subtotalTarjeta };
  }, [items]);

  return (
    <CartContext.Provider
      value={{
        items,
        isReady,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        ...totals,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart debe usarse dentro de CartProvider');
  }
  return context;
}

