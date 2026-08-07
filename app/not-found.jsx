import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-green-50 to-white">
      <div className="text-center space-y-6">
        <div className="text-6xl">🌿</div>
        
        <h1 className="text-5xl font-bold text-gray-800">
          404 - Página No Encontrada
        </h1>
        
        <p className="text-xl text-gray-600">
          Parece que esta planta se ha ido a otro jardín...
        </p>

        <Link 
          href="/"
          className="inline-block bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors mt-8"
        >
          Volver al Catálogo
        </Link>
      </div>
    </div>
  );
}
