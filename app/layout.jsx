import './globals.css';
import Link from 'next/link';
import WindowFrame from '../components/WindowFrame';
import BottomNavbar from '../components/BottomNavbar';
import { CartProvider } from '../components/CartProvider';
import FloatingCartButton from '../components/FloatingCartButton';

export const metadata = {
  title: 'Vivero La Emilia',
  description: 'Descubre nuestras plantas premium y guías de cuidado',
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="bg-cream-dark">
        <CartProvider>
          <div className="max-w-7xl mx-auto p-4">
            <WindowFrame>
              {/* Header */}
              <header className="bg-olive-600 text-cream">
                <div className="px-8 py-6 flex items-center justify-between">
                  <Link href="/" className="text-xl font-serif tracking-widest hover:opacity-80 leading-tight">
                    VIVERO LA EMILIA
                    <span className="block text-sm tracking-wide">FLORERÍA</span>
                  </Link>

                  <nav className="hidden md:flex gap-10 text-xs tracking-widest">
                    <Link href="/" className="hover:text-ocre transition-colors">
                      CATÁLOGO
                    </Link>
                    <Link href="/about" className="hover:text-ocre transition-colors">
                      SOBRE MÍ
                    </Link>
                    <Link href="/talleres" className="hover:text-ocre transition-colors">
                      TALLERES
                    </Link>
                  </nav>

                  <div className="flex items-center gap-3">
                    <Link
                      href="/carrito"
                      className="border border-cream px-6 py-2 text-xs tracking-widest hover:bg-terracota hover:border-terracota transition-colors"
                    >
                      CARRITO
                    </Link>
                    <Link
                      href="/contact"
                      className="border border-cream px-6 py-2 text-xs tracking-widest hover:bg-terracota hover:border-terracota transition-colors"
                    >
                      CONTACTO
                    </Link>
                  </div>
                </div>
              </header>

              {/* Main Content */}
              <main className="px-8 py-16 md:px-16 md:py-20 pb-24 md:pb-0">
                {children}
              </main>

              {/* Footer */}
              <footer className="bg-olive-800 text-olive-100 py-10">
                <div className="px-8 text-center">
                  <p className="text-xs tracking-widest">© 2026 VIVERO LA EMILIA. TODOS LOS DERECHOS RESERVADOS.</p>
                  <p className="text-xs mt-2 opacity-70">Realizado por Favio Tschanz Bazan</p>
                </div>
              </footer>
            </WindowFrame>
          </div>

          <BottomNavbar />
          <FloatingCartButton />
        </CartProvider>
      </body>
    </html>
  );
}
