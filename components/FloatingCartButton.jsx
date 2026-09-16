'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingCart } from 'lucide-react';
import { useCart } from './CartProvider';

export default function FloatingCartButton() {
  const pathname = usePathname();
  const { totalItems } = useCart();
  const isActive = pathname === '/carrito' || pathname === '/confirmacion-pedido';

  return (
    <Link
      href="/carrito"
      aria-label="Ir al carrito"
      className={`fixed right-4 bottom-24 md:bottom-6 z-50 rounded-full shadow-lg p-4 transition-colors ${
        isActive
          ? 'bg-olive-700 text-cream'
          : 'bg-terracota text-cream hover:bg-olive-600'
      }`}
    >
      <ShoppingCart className="w-6 h-6" />
      {totalItems > 0 && (
        <span className="absolute -top-2 -right-2 min-w-6 h-6 rounded-full bg-ocre text-olive-900 text-xs px-1 font-semibold flex items-center justify-center">
          {totalItems}
        </span>
      )}
    </Link>
  );
}

