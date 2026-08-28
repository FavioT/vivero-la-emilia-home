export default function AboutPage() {
  const equipo = [
    {
      nombre: 'CAMILA',
      img: 'https://images.unsplash.com/photo-1487070183336-b863922373d4?w=300&h=300&fit=crop'
    },
    {
      nombre: 'MATÍAS',
      img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop'
    },
    {
      nombre: 'SOFÍA',
      img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop'
    }
  ];

  return (
    <div className="space-y-24">
      {/* Title Section */}
      <div className="text-center">
        <h1 className="text-5xl md:text-6xl font-serif text-olive-800 mb-4">
          SOBRE MÍ
        </h1>
        <p className="font-script text-3xl md:text-4xl text-olive-600">Nuestra Historia</p>
      </div>

      {/* About Content - Two Columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <p className="text-olive-700 text-lg leading-relaxed">
            Somos una florería dedicada a cultivar la belleza y el bienestar a través de nuestras plantas. Con años de experiencia, hemos aprendido que cada planta tiene una historia única.
          </p>

          <p className="text-olive-700 text-lg leading-relaxed">
            Nuestro compromiso es proporcionar plantas de la más alta calidad, acompañadas de guías completas de cuidado para asegurar que prosperen en tu hogar o espacio de trabajo.
          </p>

          <div className="border-t border-olive-300 pt-6">
            <h3 className="font-script text-3xl text-olive-800 mb-4">
              Nuestra Misión
            </h3>
            <p className="text-olive-700">
              Conectar a las personas con la naturaleza a través de plantas hermosas y educación sobre su cuidado, promoviendo espacios más verdes y saludables.
            </p>
          </div>
        </div>

        <div className="bg-olive-100 h-96 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=500&h=500&fit=crop"
            alt="Plantas en vivero"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Values Section */}
      <div>
        <h2 className="text-4xl md:text-5xl font-serif text-olive-800 text-center mb-6">
          NUESTROS VALORES
        </h2>
        {/* Separador decorativo */}
        <div className="flex items-center gap-3 justify-center mb-10">
          <span className="h-1 w-16 bg-salmon rounded"></span>
          <span className="h-1 w-12 bg-lavanda rounded"></span>
          <span className="h-1 w-16 bg-sage rounded"></span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: 'Calidad Premium',
              desc: 'Seleccionamos solo las mejores plantas con estrictos controles de calidad'
            },
            {
              title: 'Educación',
              desc: 'Proporcionamos guías detalladas de cuidado para cada planta'
            },
            {
              title: 'Sostenibilidad',
              desc: 'Comprometidos con prácticas ecológicas y responsables'
            }
          ].map((value, i) => (
            <div key={i} className="bg-olive-600 text-cream p-8 min-h-56 flex flex-col justify-center">
              <h3 className="text-2xl font-serif mb-4">
                {value.title}
              </h3>
              <p className="text-sm leading-relaxed text-olive-200">
                {value.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
