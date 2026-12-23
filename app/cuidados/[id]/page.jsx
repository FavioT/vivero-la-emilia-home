import { notFound } from 'next/navigation';
import { getPlantaById, getCategoriaLabel } from '../../../lib/mockData';
import WindowFrame from '../../../components/WindowFrame';

// Vista pensada para el código QR: solo muestra la guía de cuidados,
// sin precios, carrito ni opciones de compra.
export default function CuidadosPage({ params }) {
  const planta = getPlantaById(params.id);

  if (!planta) {
    notFound();
  }

  const secciones = [
    { titulo: 'Riego', texto: planta.riego },
    { titulo: 'Iluminación', texto: planta.luz },
    { titulo: 'Temperatura', texto: planta.temperatura },
    { titulo: 'Humedad', texto: planta.humedad },
    { titulo: 'Plagas', texto: planta.plagas },
    { titulo: 'Consejos', texto: planta.tips },
  ].filter((s) => s.texto);

  return (
    <div className="max-w-3xl mx-auto p-4">
      <WindowFrame>
        <header className="bg-olive-600 text-cream px-8 py-6 text-center">
          <p className="text-xs tracking-widest">VIVERO LA EMILIA</p>
        </header>

        <main className="px-8 py-12 md:px-16 space-y-10">
          <div className="text-center space-y-2">
            <p className="text-xs tracking-widest text-olive-600 uppercase">
              {getCategoriaLabel(planta.categoria)}
            </p>
            <h1 className="font-serif text-4xl md:text-5xl uppercase tracking-wide text-olive-800">
              {planta.nombre}
            </h1>
            <div className="w-24 h-1 bg-terracota mx-auto rounded" />
          </div>

          <h2 className="font-serif text-2xl text-olive-800 tracking-wide text-center">
            GUÍA DE CUIDADOS
          </h2>

          {secciones.length > 0 ? (
            <div className="space-y-8">
              {secciones.map((s) => (
                <section key={s.titulo} className="border-b border-olive-200 pb-8">
                  <h3 className="font-serif text-xl text-olive-800 tracking-wide mb-2">{s.titulo}</h3>
                  <p className="text-olive-700 leading-relaxed">{s.texto}</p>
                </section>
              ))}
            </div>
          ) : (
            <div className="bg-olive-50 p-8 text-center text-olive-700">
              Este producto no tiene guía de cuidados.
            </div>
          )}
        </main>

        <footer className="bg-olive-800 text-olive-100 py-6 text-center">
          <p className="text-xs tracking-widest">© 2026 VIVERO LA EMILIA</p>
        </footer>
      </WindowFrame>
    </div>
  );
}
