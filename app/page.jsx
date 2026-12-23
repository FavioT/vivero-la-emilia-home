'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search } from 'lucide-react';
import PlantaCard from '../components/PlantaCard';
import { plantasMock, getCategorias, getCategoriaLabel } from '../lib/mockData';

const PAGE_SIZE = 12;

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('todas');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const categorias = getCategorias();

  const termino = searchTerm.trim().toLowerCase();
  const plantasFiltradas = plantasMock.filter((planta) => {
    const coincidenCategoria = categoriaSeleccionada === 'todas' || planta.categoria === categoriaSeleccionada;
    const coincidenBusqueda =
      !termino ||
      planta.nombre.toLowerCase().includes(termino) ||
      planta.descripcion.toLowerCase().includes(termino);
    return coincidenCategoria && coincidenBusqueda;
  });
  const plantasVisibles = plantasFiltradas.slice(0, visibleCount);
  const hasMoreProducts = visibleCount < plantasFiltradas.length;

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [searchTerm, categoriaSeleccionada]);

  return (
    <div className="space-y-16">
      {/* 1. Título */}
      <section className="text-center space-y-2">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif text-olive-800 tracking-wide">
          CATÁLOGO DE PRODUCTOS
        </h1>
        <p className="font-script text-3xl sm:text-4xl md:text-5xl text-olive-600">Nuestra colección</p>
      </section>

      {/* 2. Buscador destacado */}
      <section className="max-w-2xl mx-auto w-full">
        <label htmlFor="buscar-producto" className="sr-only">
          Buscar planta o producto
        </label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 md:left-5 top-1/2 -translate-y-1/2 w-5 h-5 md:w-6 md:h-6 text-olive-600" />
          <input
            id="buscar-producto"
            type="text"
            placeholder="Buscar planta o producto"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-none border-2 border-olive-600 bg-olive-50 pl-12 pr-3 md:pl-14 md:pr-6 py-4 text-base md:text-lg text-olive-800 placeholder-olive-500 focus:outline-none focus:border-terracota transition-colors"
          />
        </div>
      </section>

      {/* 3. Tags y categorías */}
      <section className="flex flex-wrap justify-center gap-2 md:gap-3">
        {[{ id: 'todas', label: 'Todas' }, ...categorias.map((cat) => ({ id: cat, label: getCategoriaLabel(cat) }))].map(
          (cat) => {
            const activa = categoriaSeleccionada === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={activa}
                onClick={() => setCategoriaSeleccionada(cat.id)}
                className={`border-2 px-4 md:px-5 py-3 text-xs font-semibold uppercase tracking-widest transition-colors ${
                  activa
                    ? 'bg-olive-600 border-olive-600 text-cream'
                    : 'bg-transparent border-olive-600 text-olive-700 hover:bg-terracota hover:border-terracota hover:text-cream'
                }`}
              >
                {cat.label}
              </button>
            );
          }
        )}
      </section>

      {/* 4. Catálogo de productos */}
      <section className="space-y-10">
        <h2 className="text-4xl font-serif text-olive-800 text-center">
          Nuestros Productos ({plantasFiltradas.length})
        </h2>

        {plantasFiltradas.length > 0 ? (
          <div className="space-y-8">
            <div className="plants-grid">
              {plantasVisibles.map((planta) => (
                <PlantaCard key={planta.id} planta={planta} />
              ))}
            </div>
            {hasMoreProducts && (
              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                  className="inline-block bg-olive-600 text-cream px-8 py-3 tracking-widest text-sm hover:bg-terracota transition-colors"
                >
                  CARGAR MÁS PRODUCTOS
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-16 bg-olive-50">
            <p className="text-olive-600 text-xl mb-6">
              No encontramos productos{termino ? ` con "${searchTerm}"` : ' en esta categoría'}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchTerm('');
                setCategoriaSeleccionada('todas');
              }}
              className="text-olive-700 hover:text-olive-900 font-semibold underline text-lg"
            >
              Ver todos los productos
            </button>
          </div>
        )}
      </section>

      {/* 5. Imágenes, presentación y descripción */}
      <section className="space-y-6">
        <div className="grid grid-cols-2 gap-6 max-w-2xl mx-auto">
          <div className="bg-olive-100 h-64 overflow-hidden">
            <img src="/vivero1.png" alt="Vivero La Emilia" className="w-full h-full object-cover" />
          </div>
          <div className="bg-olive-100 h-64 overflow-hidden">
            <img src="/vivero4.png" alt="Vivero La Emilia" className="w-full h-full object-cover" />
          </div>
        </div>
        <div className="max-w-2xl mx-auto bg-olive-600 text-cream py-3 text-center">
          <p className="text-xs tracking-widest">PRESENTADO POR: ANALÍA</p>
        </div>
        <p className="text-olive-700 text-lg max-w-3xl mx-auto leading-relaxed text-center">
          Descubre nuestra selección completa de productos del vivero, aromas y deco para tu hogar.
        </p>
      </section>

      {/* Información */}
      <section className="space-y-12">
        <h2 className="text-4xl font-serif text-olive-800 text-center">¿POR QUÉ ELEGIRNOS?</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: 'Plantas Premium',
              desc: 'Seleccionadas con cuidado y cultivadas en las mejores condiciones',
            },
            {
              title: 'Guías Completas',
              desc: 'Acceso a tutoriales detallados y consejos de expertos',
            },
            {
              title: 'QR Digital',
              desc: 'Códigos interactivos para información instantánea sobre cuidados',
            },
          ].map((item) => (
            <div key={item.title} className="bg-olive-600 text-cream p-8 min-h-56 flex flex-col justify-center">
              <h3 className="text-2xl font-serif mb-4">{item.title}</h3>
              <p className="text-sm leading-relaxed text-olive-200">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Llamado a la acción */}
      <section className="text-center space-y-6 py-8">
        <h2 className="text-4xl font-serif text-olive-800">¿Tienes Dudas?</h2>
        <p className="text-olive-700 text-lg">Nuestro equipo está aquí para ayudarte a encontrar la planta perfecta</p>
        <Link
          href="/contact"
          className="inline-block bg-terracota text-cream px-8 py-3 tracking-widest text-sm hover:bg-olive-600 transition-colors"
        >
          CONTACTAR
        </Link>
      </section>
    </div>
  );
}
