export default function ServicesPage() {
  const services = [
    {
      title: 'Package No. 1',
      subtitle: 'Consulta Básica',
      price: '$50',
      image: 'https://images.unsplash.com/photo-1518400987513-ef5efe99b6b8?w=600&h=400&fit=crop',
      description: 'Asesoramiento en la selección de plantas adecuadas para tu espacio. Incluye recomendaciones de ubicación y cuidados básicos.'
    },
    {
      title: 'Package No. 2',
      subtitle: 'Guía Completa Premium',
      price: '$150',
      image: 'https://images.unsplash.com/photo-1559056169-c1e970b18f8c?w=600&h=400&fit=crop',
      description: 'Consulta personalizada con seguimiento mensual. Recibe guías detalladas de cuidado, calendario de riego y asesoramiento continuo.'
    }
  ];

  return (
    <div className="space-y-20">
      {/* Title */}
      <div className="text-center">
        <h1 className="text-5xl md:text-6xl font-serif text-olive-800">
          SERVICIOS
        </h1>
      </div>

      {/* Services Grid con divisor central */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-0 md:divide-x-2 md:divide-olive-300">
        {services.map((service, i) => (
          <div key={i} className="space-y-6 md:px-12 first:pl-0 last:pr-0">
            {/* Image */}
            <div className="w-full h-56 bg-olive-100 overflow-hidden">
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Content */}
            <div>
              <h3 className="font-script text-4xl text-olive-800 mb-2">
                {service.title}
              </h3>
              <p className="text-olive-700 text-sm leading-relaxed mb-6">
                {service.description}
              </p>
              <p className="font-serif text-5xl text-olive-800">
                {service.price}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Additional Info */}
      <div className="bg-olive-50 p-12 text-center">
        <h2 className="text-3xl font-serif text-olive-800 mb-6">
          Servicios Personalizados
        </h2>
        <p className="text-olive-700 max-w-2xl mx-auto">
          Ofrecemos diseño de espacios verdes, mantenimiento a domicilio y consultoría para empresas. 
          Contáctanos para opciones personalizadas según tus necesidades específicas.
        </p>
      </div>
    </div>
  );
}

