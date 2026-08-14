'use client';

import Link from 'next/link';

export default function WorkshopCard({ workshop }) {
  const isFinished = workshop.status === 'finalizado';

  return (
    <div className="bg-cream rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden flex flex-col h-full">
      {/* Imagen */}
      <div className="relative w-full h-64 bg-olive-100 overflow-hidden">
        <img
          src={workshop.imagen}
          alt={workshop.nombre}
          className="w-full h-full object-cover hover:scale-105 transition-transform"
        />
      </div>

      {/* Contenido */}
      <div className="p-6 flex flex-col justify-between flex-grow">
        {/* Status Badge */}
        {isFinished && (
          <div className="mb-3 inline-block">
            <span className="inline-block bg-olive-500 text-cream px-3 py-1 text-xs font-semibold tracking-widest uppercase">
              Taller Finalizado
            </span>
          </div>
        )}

        {/* Título */}
        <h3 className="text-2xl font-serif text-olive-800 mb-4">
          {workshop.nombre}
        </h3>

        {/* Descripción */}
        <p className="text-olive-600 text-sm leading-relaxed mb-6 flex-grow">
          {workshop.descripcion}
        </p>

        {/* CTA Button o Fecha */}
        {!isFinished ? (
          <Link
            href={workshop.enlace || '#'}
            className="inline-block border-2 border-olive-500 text-olive-700 px-6 py-2 text-sm font-semibold hover:bg-olive-50 transition-colors text-center"
          >
            {workshop.cta}
          </Link>
        ) : (
          <div className="text-olive-600 text-sm italic">
            Este taller ya finalizó
          </div>
        )}
      </div>
    </div>
  );
}

