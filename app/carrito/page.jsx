'use client';

import Link from 'next/link';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '../../components/CartProvider';
import { formatPrice } from '../../lib/cartUtils';

export default function CarritoPage() {
  const {
    items,
    isReady,
    totalItems,
    subtotalEfectivo,
    subtotalTarjeta,
    updateQuantity,
    removeItem,
  } = useCart();

  if (!isReady) {
    return <div className="text-olive-700">Cargando carrito...</div>;
  }

  return (
    <div className="space-y-12">
      <div className="space-y-2">
        <h1 className="text-4xl font-serif text-olive-800">Carrito de compras</h1>
        <p className="text-olive-700">Productos seleccionados: {totalItems}</p>
      </div>

      {items.length === 0 ? (
        <div className="bg-olive-50 border border-olive-200 p-8 text-center space-y-4">
          <p className="text-olive-700 text-lg">Tu carrito está vacío.</p>
          <Link
            href="/"
            className="inline-block bg-terracota text-cream px-8 py-3 tracking-widest text-sm hover:bg-olive-600 transition-colors"
          >
            VER CATÁLOGO
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div key={item.id} className="border border-olive-200 bg-cream p-5 flex gap-4">
                <img src={item.imagen_url} alt={item.nombre} className="w-24 h-24 object-cover bg-olive-100" />

                <div className="flex-1 space-y-2">
                  <h2 className="text-xl font-serif text-olive-800">{item.nombre}</h2>
                  <p className="text-sm text-olive-600">Precio: {formatPrice(item.precio_efectivo)}</p>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.cantidad - 1)}
                      className="p-2 border border-olive-300 text-olive-700 hover:bg-olive-100 transition-colors"
                      aria-label={`Quitar una unidad de ${item.nombre}`}
                    >
                      <Minus className="w-4 h-4" />
                    </button>

                    <span className="min-w-8 text-center text-olive-800 font-semibold">{item.cantidad}</span>

                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.cantidad + 1)}
                      className="p-2 border border-olive-300 text-olive-700 hover:bg-olive-100 transition-colors"
                      aria-label={`Agregar una unidad de ${item.nombre}`}
                    >
                      <Plus className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="ml-auto p-2 text-terracota hover:text-olive-700 transition-colors"
                      aria-label={`Eliminar ${item.nombre} del carrito`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <aside className="border border-olive-200 bg-cream p-6 h-fit space-y-4">
            <h3 className="text-2xl font-serif text-olive-800">Resumen</h3>
            <div className="space-y-2 text-olive-700">
              <p className="flex justify-between">
                <span>Total productos</span>
                <span>{totalItems}</span>
              </p>
              <p className="flex justify-between">
                <span>Total efectivo</span>
                <span>{formatPrice(subtotalEfectivo)}</span>
              </p>
              <p className="flex justify-between">
                <span>Total tarjeta</span>
                <span>{formatPrice(subtotalTarjeta)}</span>
              </p>
            </div>

            <Link
              href="/confirmacion-pedido"
              className="block text-center bg-terracota text-cream px-6 py-3 tracking-widest text-sm hover:bg-olive-600 transition-colors"
            >
              CONTINUAR CON EL PEDIDO
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}

