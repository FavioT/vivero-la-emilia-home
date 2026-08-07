import '../globals.css';
import Link from 'next/link';

export const metadata = {
  title: 'Vivero La Emilia',
  description: 'Descubre nuestras plantas premium y guías de cuidado',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="bg-stone-50">
        {/* Header Refined */}
        <header className="bg-stone-800 text-stone-50">
          <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
            <Link href="/" className="text-2xl font-serif font-light tracking-widest hover:opacity-80">
              VIVERO LA EMILIA
              <span className="block text-sm tracking-wide">FLORERÍA</span>
            </Link>

            <nav className="flex gap-12 text-sm tracking-wide">
              <Link href="/" className="hover:text-stone-300 transition-colors">
                CATÁLOGO
              </Link>
              <Link href="/about" className="hover:text-stone-300 transition-colors">
                SOBRE MÍ
              </Link>
            </nav>

            <Link 
              href="/contact" 
              className="border border-stone-50 px-6 py-2 text-sm tracking-wide hover:bg-stone-50 hover:text-stone-800 transition-colors"
            >
              CONTACTAR
            </Link>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-6 py-16">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-stone-900 text-stone-400 mt-20 py-12">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <p className="text-sm tracking-wide">© 2026 Vivero La Emilia. Todos los derechos reservados.</p>
            <p className="text-xs mt-2">Realizado por Favio Tschanz Bazan</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
