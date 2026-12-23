'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingCart, Mail } from 'lucide-react';
import WindowFrame from './WindowFrame';
import BottomNavbar from './BottomNavbar';
import FloatingCartButton from './FloatingCartButton';
import { useCart } from './CartProvider';

// Rutas que se muestran sin el chrome de tienda (carrito, menú, botón flotante).
// La vista de cuidados la abre el QR y no debe mostrar opciones de compra.
const RUTAS_SIN_CHROME = ['/cuidados'];

export default function SiteChrome({ children }) {
  const pathname = usePathname() || '';
  const { totalItems } = useCart();
  const sinChrome = RUTAS_SIN_CHROME.some((ruta) => pathname.startsWith(ruta));

  if (sinChrome) {
    return <>{children}</>;
  }

  return (
    <>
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

              <div className="flex items-center gap-2">
                <Link
                  href="/carrito"
                  aria-label="Carrito"
                  title="Carrito"
                  className="relative w-11 h-11 flex items-center justify-center border border-cream hover:bg-terracota hover:border-terracota transition-colors"
                >
                  <ShoppingCart className="w-5 h-5" />
                  {totalItems > 0 && (
                    <span className="absolute -top-2 -right-2 min-w-5 h-5 px-1 rounded-full bg-ocre text-olive-900 text-[10px] font-semibold flex items-center justify-center">
                      {totalItems}
                    </span>
                  )}
                </Link>
                <Link
                  href="/contact"
                  aria-label="Contacto"
                  title="Contacto"
                  className="w-11 h-11 flex items-center justify-center border border-cream hover:bg-terracota hover:border-terracota transition-colors"
                >
                  <Mail className="w-5 h-5" />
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
    </>
  );
}
