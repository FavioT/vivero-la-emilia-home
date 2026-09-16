'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Leaf, User, BookOpen, Mail, ShoppingCart } from 'lucide-react';
import { useCart } from './CartProvider';

export default function BottomNavbar() {
  const pathname = usePathname();
  const { totalItems } = useCart();

  const navItems = [
    { href: '/', label: 'Catálogo', Icon: Leaf },
    { href: '/carrito', label: 'Carrito', Icon: ShoppingCart },
    { href: '/about', label: 'Sobre mí', Icon: User },
    { href: '/talleres', label: 'Talleres', Icon: BookOpen },
    { href: '/contact', label: 'Contacto', Icon: Mail },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-olive-600 text-cream border-t-2 border-olive-700 z-50">
      <div className="flex justify-around max-w-7xl mx-auto">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href === '/carrito' && pathname === '/confirmacion-pedido');
          const Icon = item.Icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex-1 flex flex-col items-center justify-center py-3 px-2 text-xs tracking-widest transition-colors ${
                isActive
                  ? 'bg-olive-700 text-ocre'
                  : 'hover:bg-olive-700 text-cream'
              }`}
            >
              <div className="relative">
                <Icon className="w-6 h-6 mb-1" />
                {item.href === '/carrito' && totalItems > 0 && (
                  <span className="absolute -top-2 -right-3 min-w-4 h-4 rounded-full bg-ocre text-olive-900 text-[10px] px-1 font-semibold flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </div>
              <span className="text-center">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
