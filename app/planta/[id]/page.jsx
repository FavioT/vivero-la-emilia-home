'use client';

import { getPlantaById, getCategoriaLabel } from '../../../lib/mockData';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import QRGenerator from '../../../components/QRGenerator';

export default function PlantaPage({ params }) {
  const planta = getPlantaById(params.id);

  if (!planta) {
    notFound();
  }

  const nombrePartes = planta.nombre.split(' ');
  const primeraPalabra = nombrePartes[0];
  const restoPalabras = nombrePartes.slice(1).join(' ');

  const formatPrice = (precio) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      minimumFractionDigits: 0
    }).format(precio);
  };

  return (
    <div className="space-y-24">
      <Link
        href="/"
        className="inline-block text-xs tracking-[0.2em] uppercase text-olive-600 hover:text-olive-800"
      >
        ← Volver al catálogo
      </Link>

      {/* Sección Principal - Imagen + Información */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start -mt-6">
        {/* Collage de imágenes */}
        <div className="grid grid-cols-2 gap-4 h-[480px]">
          <div className="row-span-2 overflow-hidden">
            <img
              src={planta.imagen_url}
              alt={planta.nombre}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="overflow-hidden">
            <img
              src={planta.imagen_url}
              alt={planta.nombre}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="overflow-hidden">
            <img
              src={planta.imagen_url}
              alt={planta.nombre}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Encabezado + info rápida */}
        <div className="space-y-6">
          <div>
            <p className="text-xs tracking-widest text-olive-600 uppercase mb-2 font-semibold">
              {getCategoriaLabel(planta.categoria)}
            </p>
            <h1 className="font-serif text-5xl md:text-6xl uppercase tracking-wide text-olive-800 leading-none">
              {primeraPalabra}
            </h1>
            {restoPalabras && (
              <h2 className="font-script text-5xl md:text-6xl text-olive-700 -mt-2">
                {restoPalabras}
              </h2>
            )}
          </div>

          {/* Precio Destacado */}
          <div>
            <p className="text-xs tracking-widest text-olive-600 uppercase mb-2">Precio</p>
            <p className="text-4xl font-serif text-olive-800 font-bold">
              {formatPrice(planta.precio)}
            </p>
          </div>

          {/* Datos rápidos debajo del título */}
          <div className="border-t border-b border-olive-300 py-6 space-y-4">
            <div className="flex justify-between items-center pb-4 border-b-2 border-olive-400">
              <span className="text-xs tracking-widest text-olive-600 uppercase">Categoría</span>
              <span className="font-serif text-olive-800 text-xl font-semibold">{getCategoriaLabel(planta.categoria)}</span>
            </div>
            <div className="flex justify-between items-center pt-4">
              <span className="text-xs tracking-widest text-olive-600 uppercase">Temperatura</span>
              <span className="font-serif text-olive-800 text-lg">{planta.temperatura}</span>
            </div>
            <div className="flex justify-between items-center border-t border-olive-200 pt-4">
              <span className="text-xs tracking-widest text-olive-600 uppercase">Humedad</span>
              <span className="font-serif text-olive-800 text-lg">{planta.humedad}</span>
            </div>
            <div className="flex justify-between items-center border-t border-olive-200 pt-4">
              <span className="text-xs tracking-widest text-olive-600 uppercase">Dificultad</span>
              <span className="font-serif text-olive-800 text-lg">Principiante</span>
            </div>
          </div>

          <p className="text-olive-700 leading-relaxed text-lg">
            {planta.descripcion}
          </p>
        </div>
      </div>

      {/* Sección de Cuidados - Diseño Limpio */}
      <div className="space-y-12">
        <div className="text-center">
          <h2 className="font-serif text-4xl text-olive-800 tracking-wide mb-2">
            GUÍA DE CUIDADOS
          </h2>
          <div className="w-24 h-px bg-olive-300 mx-auto"></div>
        </div>

        {/* Grid: Cuidados + QR */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Columna de cuidados (2/3) */}
          <div className="lg:col-span-2 space-y-10">
            {/* Riego */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-start pb-10 border-b border-olive-200">
              <div>
                <h3 className="font-serif text-xl text-olive-800 tracking-wide">
                  Riego
                </h3>
              </div>
              <div className="md:col-span-3">
                <p className="text-olive-700 leading-relaxed">
                  {planta.riego}
                </p>
              </div>
            </div>

            {/* Luz */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-start pb-10 border-b border-olive-200">
              <div>
                <h3 className="font-serif text-xl text-olive-800 tracking-wide">
                  Iluminación
                </h3>
              </div>
              <div className="md:col-span-3">
                <p className="text-olive-700 leading-relaxed">
                  {planta.luz}
                </p>
              </div>
            </div>

            {/* Plagas */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-start pb-10 border-b border-olive-200">
              <div>
                <h3 className="font-serif text-xl text-olive-800 tracking-wide">
                  Plagas
                </h3>
              </div>
              <div className="md:col-span-3">
                <p className="text-olive-700 leading-relaxed mb-3">
                  {planta.plagas}
                </p>
                <p className="text-olive-600 text-sm italic">
                  Inspecciona regularmente el envés de las hojas para detectar señales tempranas.
                </p>
              </div>
            </div>

            {/* Tips */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-start">
              <div>
                <h3 className="font-serif text-xl text-olive-800 tracking-wide">
                  Consejos
                </h3>
              </div>
              <div className="md:col-span-3">
                <p className="text-olive-700 leading-relaxed">
                  {planta.tips}
                </p>
              </div>
            </div>
          </div>

          {/* Columna de QR (1/3) */}
          <div className="lg:col-span-1">
            <QRGenerator plantaId={planta.id} plantaNombre={planta.nombre} />
          </div>
        </div>
      </div>

      {/* Sección de Información Extra */}
      <div className="bg-olive-800 text-cream py-16 -mx-8 md:-mx-16 px-8 md:px-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-3xl tracking-wide mb-12 text-center">
            INFORMACIÓN ADICIONAL
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="space-y-3">
              <h4 className="text-xs tracking-widest uppercase text-green-300">Nivel de Cuidado</h4>
              <p className="text-olive-200 leading-relaxed">
                Perfecta para principiantes. Requiere atención básica y perdona errores ocasionales.
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs tracking-widest uppercase text-green-300">Ubicación Ideal</h4>
              <p className="text-olive-200 leading-relaxed">
                Sala, dormitorio, oficina o baño con luz natural. Versátil y decorativa.
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs tracking-widest uppercase text-green-300">Beneficios</h4>
              <p className="text-olive-200 leading-relaxed">
                Purifica el aire, reduce el estrés y añade vida a tu espacio interior.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="text-center space-y-6 max-w-2xl mx-auto py-8">
        <h3 className="font-serif text-3xl text-olive-800 tracking-wide">
          ¿Interesado en esta planta?
        </h3>
        <p className="text-olive-700 leading-relaxed">
          Contáctanos para obtener más información sobre disponibilidad, cuidados personalizados y opciones de entrega.
        </p>
        <Link
          href="/contact"
          className="inline-block bg-olive-800 text-cream px-10 py-4 tracking-widest text-sm hover:bg-olive-700 transition-colors"
        >
          CONTACTAR
        </Link>
      </div>
    </div>
  );
}
