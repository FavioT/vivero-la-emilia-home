'use client';

import { useState } from 'react';
import { useEffect } from 'react';
import Link from 'next/link';
import PlantaCard from '../components/PlantaCard';
import { plantasMock, getCategorias, getCategoriaLabel } from '../lib/mockData';

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('todas');
  const [visibleCount, setVisibleCount] = useState(12);
  const categorias = getCategorias();

  const plantasFiltradas = plantasMock.filter(planta => {
    const coincidenCategoria = categoriaSeleccionada === 'todas' || planta.categoria === categoriaSeleccionada;
    const coincidenBusqueda = 
      planta.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      planta.descripcion.toLowerCase().includes(searchTerm.toLowerCase());
    return coincidenCategoria && coincidenBusqueda;
  });
  const plantasVisibles = plantasFiltradas.slice(0, visibleCount);
  const hasMoreProducts = visibleCount < plantasFiltradas.length;

  useEffect(() => {
    setVisibleCount(12);
  }, [searchTerm, categoriaSeleccionada]);

  return (
    <div className="space-y-24">
      {/* Hero Section - Refined */}
      <section className="text-center space-y-8">
        <div>
          <h1 className="text-5xl md:text-6xl font-serif text-olive-800 tracking-wide">
            CATÁLOGO DE PRODUCTOS
          </h1>
          <p className="font-script text-4xl md:text-5xl text-olive-600 mt-2">Nuestra colección</p>
        </div>

        <div className="max-w-2xl mx-auto grid grid-cols-2 gap-6">
          <div className="bg-olive-100 h-64 overflow-hidden">
            <img
              src="/vivero1.png"
              alt="Vivero La Emilia"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="bg-olive-100 h-64 overflow-hidden">
            <img
              src="/vivero4.png"
              alt="Vivero La Emilia"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="max-w-2xl mx-auto -mt-6 bg-olive-600 text-cream py-3">
          <p className="text-xs tracking-widest">PRESENTADO POR: ANALÍA</p>
        </div>

        <p className="text-olive-700 text-lg max-w-3xl mx-auto leading-relaxed">
          Descubre nuestra selección completa de productos del vivero, aromas y deco para tu hogar.
        </p>
      </section>

      {/* Search Section */}
      <div className="max-w-md mx-auto">
        <input
          type="text"
          placeholder="Buscar producto..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-6 py-3 border-b-2 border-olive-300 bg-transparent focus:outline-none focus:border-olive-700 transition-colors text-olive-700 placeholder-olive-400"
        />
      </div>

      {/* Filtro por Categorías */}
      <div className="flex flex-wrap justify-center gap-3">
        <button
          onClick={() => setCategoriaSeleccionada('todas')}
          className={`px-5 py-2 text-xs tracking-wide font-light transition-all ${
            categoriaSeleccionada === 'todas'
              ? 'bg-olive-600 text-cream'
              : 'border border-olive-300 text-olive-600 hover:border-terracota hover:text-terracota'
          }`}
        >
          Todas
        </button>
        {categorias.map(cat => (
          <button
            key={cat}
            onClick={() => setCategoriaSeleccionada(cat)}
            className={`px-5 py-2 text-xs tracking-wide font-light transition-all ${
              categoriaSeleccionada === cat
                ? 'bg-olive-600 text-cream'
                : 'border border-olive-300 text-olive-600 hover:border-terracota hover:text-terracota'
            }`}
          >
            {getCategoriaLabel(cat)}
          </button>
        ))}
      </div>

      {/* Plants Grid */}
      <section className="space-y-10">
        {/* Separador decorativo */}
        <div className="flex items-center gap-3 justify-center">
          <span className="h-px flex-1 max-w-[80px] bg-salmon"></span>
          <span className="h-px flex-1 max-w-[60px] bg-lavanda"></span>
          <span className="h-px flex-1 max-w-[80px] bg-sage"></span>
        </div>

        <h2 className="text-4xl font-serif text-olive-800 text-center">
          Nuestros Productos ({plantasFiltradas.length})
        </h2>

        {plantasFiltradas.length > 0 ? (
          <div className="space-y-8">
            <div className="plants-grid">
              {plantasVisibles.map(planta => (
                <PlantaCard key={planta.id} planta={planta} />
              ))}
            </div>
            {hasMoreProducts && (
              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount(prev => prev + 12)}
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
              No encontramos productos con "{searchTerm}"
            </p>
            <button
              onClick={() => setSearchTerm('')}
              className="text-olive-700 hover:text-olive-900 font-semibold underline text-lg"
            >
              Ver todos los productos
            </button>
          </div>
        )}
      </section>

      {/* Info Section - Values style */}
      <section className="space-y-12">
        <h2 className="text-4xl font-serif text-olive-800 text-center">
          ¿POR QUÉ ELEGIRNOS?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: 'Plantas Premium',
              desc: 'Seleccionadas con cuidado y cultivadas en las mejores condiciones'
            },
            {
              title: 'Guías Completas',
              desc: 'Acceso a tutoriales detallados y consejos de expertos'
            },
            {
              title: 'QR Digital',
              desc: 'Códigos interactivos para información instantánea sobre cuidados'
            }
          ].map((item, i) => (
            <div key={i} className="bg-olive-600 text-cream p-8 min-h-56 flex flex-col justify-center">
              <h3 className="text-2xl font-serif mb-4">{item.title}</h3>
              <p className="text-sm leading-relaxed text-olive-200">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="text-center space-y-6 py-8">
        <h2 className="text-4xl font-serif text-olive-800">
          ¿Tienes Dudas?
        </h2>
        <p className="text-olive-700 text-lg">
          Nuestro equipo está aquí para ayudarte a encontrar la planta perfecta
        </p>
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
