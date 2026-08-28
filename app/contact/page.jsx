import { Phone, Mail, Globe, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';

export default function ContactPage() {
  const infoItems = [
    { icon: Phone, text: '+54 (123) 456-7890' },
    { icon: Mail, text: 'info@floreria.com' },
    { icon: Globe, text: 'www.floreria.com' },
    { icon: MapPin, text: 'Calle Flores 123, Ciudad, País' }
  ];

  const socialLinks = [
    { icon: Instagram, url: '#', name: 'Instagram' },
    { icon: Facebook, url: '#', name: 'Facebook' },
    { icon: Twitter, url: '#', name: 'Twitter' }
  ];

  const horarios = [
    { dia: 'Lunes a Viernes', horario: '10:00 AM - 7:00 PM' },
    { dia: 'Sábado', horario: '10:00 AM - 6:00 PM' },
    { dia: 'Domingo', horario: 'Cerrado' }
  ];

  return (
    <div className="space-y-16">
      {/* Title Section */}
      <div className="text-center">
        <h1 className="text-5xl md:text-6xl font-serif text-olive-800 mb-4">
          CONTACTO
        </h1>
        <p className="font-script text-3xl text-olive-600">
          @viverolaemilia
        </p>
      </div>

      {/* Horarios Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="bg-olive-50 p-10 rounded-lg">
          <h2 className="text-3xl font-serif text-olive-800 mb-8">
            Horarios de Atención
          </h2>
          <div className="space-y-6">
            {horarios.map((item, i) => (
              <div key={i} className="border-b border-olive-200 pb-4 last:border-0">
                <p className="font-serif text-olive-700 text-lg mb-2">{item.dia}</p>
                <p className="text-olive-600">{item.horario}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Ubicación Section */}
        <div className="bg-olive-100 p-10 rounded-lg">
          <h2 className="text-3xl font-serif text-olive-800 mb-8">
            Ubicación
          </h2>
          <div className="space-y-6">
            <div>
              <p className="text-olive-700 font-semibold mb-3">📍 Dirección Principal</p>
              <p className="text-olive-600 leading-relaxed">
                Calle Flores 123<br />
                Ciudad, País<br />
                CP 28001
              </p>
            </div>
            <div className="bg-olive-200 h-40 rounded-lg overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.1234567890!2d-74.0060!3d40.7128!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQyJzQ2LjAiTiA3NMKwMDAnMjEuNiJX!5e0!3m2!1ses!2sar!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Social Links Section */}
      <section className="text-center space-y-8">
        <div>
          <h2 className="text-3xl font-serif text-olive-800 mb-6">
            Síguenos en Redes Sociales
          </h2>
          <p className="text-olive-600 mb-8">Conecta con nosotros para conocer las últimas novedades</p>
          <div className="flex gap-6 justify-center">
            {socialLinks.map(({ icon: Icon, url, name }, i) => (
              <a
                key={i}
                href={url}
                aria-label={name}
                className="w-14 h-14 flex items-center justify-center rounded-full border-2 border-terracota text-terracota hover:bg-terracota hover:text-cream transition-colors"
              >
                <Icon size={24} />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="bg-olive-600 text-cream py-16 px-8 rounded-lg text-center space-y-6">
        <h2 className="text-4xl font-serif">¿Tienes Preguntas?</h2>
        <p className="text-lg text-cream-dark max-w-2xl mx-auto">
          Nuestro equipo está aquí para ayudarte. No dudes en contactarnos por cualquiera de nuestros canales.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="tel:+541234567890"
            className="inline-block bg-cream text-olive-600 px-8 py-3 font-semibold hover:bg-terracota hover:text-cream transition-colors"
          >
            LLAMAR AHORA
          </a>
          <a
            href="mailto:info@floreria.com"
            className="inline-block border-2 border-cream text-cream px-8 py-3 font-semibold hover:bg-cream hover:text-olive-600 transition-colors"
          >
            ENVIAR EMAIL
          </a>
        </div>
      </section>
    </div>
  );
}

