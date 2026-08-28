'use client';

import Link from 'next/link';
import { getCategoriaLabel } from '../lib/mockData';

export default function PlantaCard({ planta }) {
  const formatPrice = (precio) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      minimumFractionDigits: 0
    }).format(precio);
  };

  return (
    <Link href={`/planta/${planta.id}`}>
      <div className="bg-cream hover:shadow-md transition-shadow cursor-pointer overflow-hidden border border-olive-200 group">
        {/* Badge de categoría */}
        <div className="relative w-full h-48 bg-olive-100 overflow-hidden">
          <div className="absolute top-3 right-3 z-10 bg-cream/90 backdrop-blur-sm border border-olive-300 text-olive-700 px-3 py-1 text-xs font-light tracking-wide">
            {getCategoriaLabel(planta.categoria)}
          </div>
          <img
            src={planta.imagen_url}
            alt={planta.nombre}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Contenido */}
        <div className="p-6">
          <h3 className="font-serif text-xl text-olive-800 mb-3 tracking-wide">
            {planta.nombre}
          </h3>
          
          <p className="text-olive-600 text-sm leading-relaxed line-clamp-2 mb-4">
            {planta.descripcion}
          </p>

          {/* Precio y Call to Action */}
          <div className="mt-5 pt-4 border-t border-olive-200 flex items-center justify-between">
            <span className="text-lg font-serif text-olive-700 font-semibold">
              {formatPrice(planta.precio)}
            </span>
            <span className="text-xs tracking-widest text-terracota hover:text-olive-600 transition-colors font-semibold">
              VER →
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
