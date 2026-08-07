'use client';

import { useState } from 'react';
import Link from 'next/link';
import PlantaCard from '../components/PlantaCard';
import { plantasMock } from '../lib/mockData';

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');

  const plantasFiltradas = plantasMock.filter(planta =>
    planta.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    planta.descripcion.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-24">
      {/* Hero Section - Refined */}
      <section className="text-center space-y-8">
        <div>
          <h1 className="text-5xl md:text-6xl font-serif text-brown-800 tracking-wide">
            CATÁLOGO DE PLANTAS
          </h1>
          <p className="font-script text-4xl md:text-5xl text-brown-600 mt-2">Nuestra colección</p>
        </div>

        <div className="max-w-2xl mx-auto grid grid-cols-2 gap-6">
          <div className="bg-brown-100 h-64 overflow-hidden">
            <img
              src="https://picsum.photos/500/500?random=101"
              alt="Planta destacada"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="bg-brown-100 h-64 overflow-hidden">
            <img
              src="https://picsum.photos/500/500?random=102"
              alt="Planta destacada"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="max-w-2xl mx-auto -mt-6 bg-brown-800 text-cream py-3">
          <p className="text-xs tracking-widest">PRESENTADO POR: ANALÍA</p>
        </div>

        <p className="text-brown-700 text-lg max-w-3xl mx-auto leading-relaxed">
          Descubre nuestra selección curada de plantas premium. Cada una viene con una guía completa de cuidado
          y está acompañada de códigos QR para acceso inmediato a tutoriales y recomendaciones personalizadas.
        </p>
      </section>

      {/* Search Section */}
      <div className="max-w-md mx-auto">
        <input
          type="text"
          placeholder="Buscar planta..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-6 py-3 border-b-2 border-brown-300 bg-transparent focus:outline-none focus:border-brown-700 transition-colors text-brown-700 placeholder-brown-400"
        />
      </div>

      {/* Plants Grid */}
      <section className="space-y-10">
        <h2 className="text-4xl font-serif text-brown-800 text-center">
          Nuestras Plantas ({plantasFiltradas.length})
        </h2>

        {plantasFiltradas.length > 0 ? (
          <div className="plants-grid">
            {plantasFiltradas.map(planta => (
              <PlantaCard key={planta.id} planta={planta} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-brown-50">
            <p className="text-brown-600 text-xl mb-6">
              No encontramos plantas con "{searchTerm}"
            </p>
            <button
              onClick={() => setSearchTerm('')}
              className="text-brown-700 hover:text-brown-900 font-semibold underline text-lg"
            >
              Ver todas las plantas
            </button>
          </div>
        )}
      </section>

      {/* Info Section - Values style */}
      <section className="space-y-12">
        <h2 className="text-4xl font-serif text-brown-800 text-center">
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
            <div key={i} className="bg-brown-800 text-cream p-8 min-h-56 flex flex-col justify-center">
              <h3 className="text-2xl font-serif mb-4">{item.title}</h3>
              <p className="text-sm leading-relaxed text-brown-200">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="text-center space-y-6 py-8">
        <h2 className="text-4xl font-serif text-brown-800">
          ¿Tienes Dudas?
        </h2>
        <p className="text-brown-700 text-lg">
          Nuestro equipo está aquí para ayudarte a encontrar la planta perfecta
        </p>
        <Link
          href="/contact"
          className="inline-block bg-brown-800 text-cream px-8 py-3 tracking-widest text-sm hover:bg-brown-700 transition-colors"
        >
          CONTACTAR
        </Link>
      </section>
    </div>
  );
}
