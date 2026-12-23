import './globals.css';
import { CartProvider } from '../components/CartProvider';
import SiteChrome from '../components/SiteChrome';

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
          <SiteChrome>{children}</SiteChrome>
        </CartProvider>
      </body>
    </html>
  );
}
