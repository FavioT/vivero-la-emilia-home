'use client';

import { ShoppingCart } from 'lucide-react';
import Link from 'next/link';
import { getCategoriaLabel } from '../lib/mockData';
import { useCart } from './CartProvider';
import { formatPrice } from '../lib/cartUtils';
import ColoresProducto from './ColoresProducto';

export default function PlantaCard({ planta }) {
  const { addItem } = useCart();

  return (
    <div className="bg-cream hover:shadow-md transition-shadow overflow-hidden border border-olive-200 group">
      {/* Badge de categoría */}
      <Link
        href={`/planta/${planta.id}`}
        className="relative block w-full h-48 bg-olive-100 overflow-hidden"
      >
        <div className="absolute top-3 right-3 z-10 bg-cream/90 backdrop-blur-sm border border-olive-300 text-olive-700 px-3 py-1 text-xs font-light tracking-wide">
          {getCategoriaLabel(planta.categoria)}
        </div>
        <img
          src={planta.imagen_url}
          alt={planta.nombre}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = '/sin-foto.svg';
          }}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </Link>

      {/* Contenido */}
      <div className="p-6">
        <Link href={`/planta/${planta.id}`}>
          <h3 className="font-serif text-xl text-olive-800 mb-3 tracking-wide">
            {planta.nombre}
          </h3>

          <p className="text-olive-600 text-sm leading-relaxed line-clamp-2 mb-4">
            {planta.descripcion}
          </p>
        </Link>

        <ColoresProducto
          disponibles={planta.colores_disponibles}
          colores={planta.colores}
          variant="card"
        />

        {/* Precio y Call to Action */}
        <div className="mt-5 pt-4 border-t border-olive-200 space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-sm text-olive-600">
                Efectivo:{' '}
                <span className="font-serif text-olive-700 font-semibold">
                  {formatPrice(planta.precio_efectivo)}
                </span>
              </p>
              <p className="text-sm text-olive-600">
                Tarjeta:{' '}
                <span className="font-serif text-olive-700 font-semibold">
                  {formatPrice(planta.precio_tarjeta)}
                </span>
              </p>
            </div>
            <Link
              href={`/planta/${planta.id}`}
              className="text-xs tracking-widest text-terracota hover:text-olive-600 transition-colors font-semibold"
            >
              VER →
            </Link>
          </div>

          <button
            type="button"
            onClick={() => addItem(planta)}
            className="w-full bg-terracota text-cream px-4 py-3 text-xs tracking-widest hover:bg-olive-600 transition-colors inline-flex items-center justify-center gap-2"
          >
            <ShoppingCart className="w-4 h-4" />
            AGREGAR AL CARRITO
          </button>
        </div>
      </div>
    </div>
  );
}
