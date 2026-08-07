'use client';

import Link from 'next/link';

export default function PlantaCard({ planta }) {
  return (
    <Link href={`/planta/${planta.id}`}>
      <div className="bg-cream hover:shadow-md transition-shadow cursor-pointer overflow-hidden border border-brown-200 group">
        {/* Imagen */}
        <div className="relative w-full h-48 bg-brown-100 overflow-hidden">
          <img
            src={planta.imagen_url}
            alt={planta.nombre}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Contenido */}
        <div className="p-6">
          <h3 className="font-serif text-xl text-brown-800 mb-3 tracking-wide">
            {planta.nombre}
          </h3>
          
          <p className="text-brown-600 text-sm leading-relaxed line-clamp-2 mb-4">
            {planta.descripcion}
          </p>

          {/* Call to action */}
          <div className="mt-5 pt-4 border-t border-brown-200">
            <span className="text-xs tracking-widest text-brown-700 hover:text-brown-900 transition-colors font-semibold">
              VER CUIDADOS →
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
