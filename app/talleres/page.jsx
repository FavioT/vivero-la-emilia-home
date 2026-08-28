'use client';

import WorkshopCard from '../../components/WorkshopCard';

const talleres = [
  {
    id: 1,
    nombre: 'Taller Velomancia',
    descripcion: 'Aprende el arte ancestral de la velomancia y descubre cómo interpretar las formas de las velas para obtener insights sobre tu vida.',
    imagen: 'https://picsum.photos/500/400?random=201',
    status: 'activo',
    cta: '17/08 Inscribite acá',
    enlace: '#inscripcion-velomancia'
  },
  {
    id: 2,
    nombre: 'Taller de Kokedamas',
    descripcion: 'Crea hermosas kokedamas, plantas flotantes envueltas en musgo. Aprende la técnica japonesa para hacer arreglos únicos y decorativos.',
    imagen: 'https://picsum.photos/500/400?random=202',
    status: 'finalizado',
    cta: null
  },
  {
    id: 3,
    nombre: 'Mix Suculentas',
    descripcion: 'Diseña tu propio arreglo de suculentas. Aprende sobre las diferentes variedades y cómo cuidarlas para que duren años.',
    imagen: 'https://picsum.photos/500/400?random=203',
    status: 'finalizado',
    cta: null
  }
];

export default function TalleresPage() {
  return (
    <div className="space-y-16">
      {/* Title Section */}
      <div className="text-center">
        <h1 className="text-5xl md:text-6xl font-serif text-olive-800 mb-4">
          NUESTROS TALLERES
        </h1>
        <p className="font-script text-3xl md:text-4xl text-olive-600">Espacios de Creatividad</p>
      </div>

      {/* Talleres Grid */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {talleres.map(taller => (
            <WorkshopCard key={taller.id} workshop={taller} />
          ))}
        </div>
      </section>

      {/* Info Section */}
      <section className="bg-olive-600 text-cream py-16 px-6">
        <div className="max-w-4xl mx-auto space-y-6">
          <h2 className="text-4xl font-serif">¿Por qué asistir a nuestros talleres?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-serif mb-3">Aprendizaje Experiencial</h3>
              <p className="text-cream-dark leading-relaxed">
                Nuestros talleres combinan teoría y práctica, permitiéndote aprender haciendo en un ambiente acogedor y seguro.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-serif mb-3">Comunidad y Conexión</h3>
              <p className="text-cream-dark leading-relaxed">
                Conoce personas con intereses similares, comparte experiencias y construye conexiones significativas.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-serif mb-3">Expertos en Plantas</h3>
              <p className="text-cream-dark leading-relaxed">
                Nuestros facilitadores son especialistas apasionados que comparten sus conocimientos y experiencia.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-serif mb-3">Bienestar Integral</h3>
              <p className="text-cream-dark leading-relaxed">
                Desconéctate del ruido cotidiano y reconecta con la naturaleza para mejorar tu bienestar físico y emocional.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-4xl mx-auto px-6 py-16 text-center space-y-8">
        <div>
          <h2 className="text-4xl font-serif text-olive-800 mb-4">
            ¿Próximos talleres?
          </h2>
          <p className="text-olive-600 text-lg">
            Mantente atento a nuestras próximas actividades. Nos encantaría tenerte en nuestros espacios.
          </p>
        </div>
        <a
          href="/contact"
          className="inline-block bg-terracota text-cream px-8 py-3 tracking-widest text-sm font-semibold hover:bg-olive-600 transition-colors"
        >
          CONTACTAR PARA MÁS INFO
        </a>
      </section>
    </div>
  );
}

