'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Leaf, User, BookOpen, Mail } from 'lucide-react';

export default function BottomNavbar() {
  const pathname = usePathname();

  const navItems = [
    { href: '/', label: 'Catálogo', Icon: Leaf },
    { href: '/about', label: 'Sobre mí', Icon: User },
    { href: '/talleres', label: 'Talleres', Icon: BookOpen },
    { href: '/contact', label: 'Contacto', Icon: Mail },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-olive-800 text-cream border-t-2 border-olive-700 z-50">
      <div className="flex justify-around max-w-7xl mx-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.Icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex-1 flex flex-col items-center justify-center py-3 px-2 text-xs tracking-widest transition-colors ${
                isActive
                  ? 'bg-olive-700 text-green-300'
                  : 'hover:bg-olive-700 text-cream'
              }`}
            >
              <Icon className="w-6 h-6 mb-1" />
              <span className="text-center">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

