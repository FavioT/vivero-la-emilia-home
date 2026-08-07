'use client';

import { useState } from 'react';
import Link from 'next/link';
import PlantaCard from '../PlantaCard';
import { plantasMock } from '../mockData';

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
        <div className="text-6xl font-serif font-light">
          <h1 className="text-stone-800">CATÁLOGO DE PLANTAS</h1>
          <p className="text-4xl italic text-stone-600 mt-2">Nuestra colección</p>
        </div>

        <div className="max-w-2xl mx-auto grid grid-cols-2 gap-8">
          <div className="bg-stone-200 h-64 rounded-lg overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1614727894578-e0d2e8e8f000?w=500&h=500&fit=crop"
              alt="Planta destacada"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="bg-stone-200 h-64 rounded-lg overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1597848212624-753a6238f3c7?w=500&h=500&fit=crop"
              alt="Planta destacada"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <p className="text-stone-700 text-lg max-w-3xl mx-auto leading-relaxed">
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
          className="w-full px-6 py-3 border-b-2 border-stone-400 bg-transparent focus:outline-none focus:border-stone-700 transition-colors text-stone-700 placeholder-stone-500"
        />
      </div>

      {/* Plants Grid */}
      <section className="space-y-8">
        <h2 className="text-4xl font-serif font-light text-stone-800 text-center">
          Nuestras Plantas ({plantasFiltradas.length})
        </h2>

        {plantasFiltradas.length > 0 ? (
          <div className="plants-grid">
            {plantasFiltradas.map(planta => (
              <PlantaCard key={planta.id} planta={planta} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-stone-100 rounded-lg">
            <p className="text-stone-600 text-xl mb-6">
              No encontramos plantas con "{searchTerm}"
            </p>
            <button
              onClick={() => setSearchTerm('')}
              className="text-stone-700 hover:text-stone-900 font-semibold underline text-lg"
            >
              Ver todas las plantas
            </button>
          </div>
        )}
      </section>

      {/* Info Section */}
      <section className="bg-stone-800 text-stone-50 p-16 rounded-lg space-y-12">
        <h2 className="text-4xl font-serif font-light text-center">
          ¿Por Qué Elegirnos?
        </h2>

        <div className="grid grid-cols-3 gap-12">
          {[
            {
              icon: '🌿',
              title: 'Plantas Premium',
              desc: 'Seleccionadas con cuidado y cultivadas en las mejores condiciones'
            },
            {
              icon: '📚',
              title: 'Guías Completas',
              desc: 'Acceso a tutoriales detallados y consejos de expertos'
            },
            {
              icon: '📱',
              title: 'QR Digital',
              desc: 'Códigos interactivos para información instantánea sobre cuidados'
            }
          ].map((item, i) => (
            <div key={i} className="text-center space-y-4">
              <div className="text-5xl">{item.icon}</div>
              <h3 className="text-2xl font-serif font-light">{item.title}</h3>
              <p className="text-stone-300 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="text-center space-y-6 py-12">
        <h2 className="text-4xl font-serif font-light text-stone-800">
          ¿Tienes Dudas?
        </h2>
        <p className="text-stone-700 text-lg">
          Nuestro equipo está aquí para ayudarte a encontrar la planta perfecta
        </p>
        <Link
          href="/contact"
          className="inline-block bg-stone-700 text-stone-50 px-8 py-3 tracking-widest font-light hover:bg-stone-800 transition-colors"
        >
          CONTACTAR
        </Link>
      </section>
    </div>
  );
}
