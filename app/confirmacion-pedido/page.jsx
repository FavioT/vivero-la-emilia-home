'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useCart } from '../../components/CartProvider';
import { buildWhatsAppLink, buildWhatsAppOrderText, formatPrice } from '../../lib/cartUtils';

export default function ConfirmacionPedidoPage() {
  const { items, isReady, subtotalEfectivo, clearCart } = useCart();
  const [customerName, setCustomerName] = useState('');

  const whatsappLink = useMemo(() => {
    const message = buildWhatsAppOrderText({
      items,
      total: subtotalEfectivo,
      customerName,
    });
    return buildWhatsAppLink(message);
  }, [customerName, items, subtotalEfectivo]);

  if (!isReady) {
    return <div className="text-olive-700">Preparando confirmación...</div>;
  }

  if (items.length === 0) {
    return (
      <div className="space-y-6 text-center">
        <h1 className="text-4xl font-serif text-olive-800">Confirmación de pedido</h1>
        <p className="text-olive-700">No hay productos en tu carrito para confirmar.</p>
        <Link
          href="/"
          className="inline-block bg-terracota text-cream px-8 py-3 tracking-widest text-sm hover:bg-olive-600 transition-colors"
        >
          VOLVER AL CATÁLOGO
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <h1 className="text-4xl font-serif text-olive-800">Confirmación de pedido</h1>
        <p className="text-olive-700">
          Revisa tu pedido. Al confirmar, se abrirá WhatsApp con el listado completo en texto.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 border border-olive-200 bg-cream p-6 space-y-4">
          <h2 className="text-2xl font-serif text-olive-800">Listado de productos</h2>
          <div className="space-y-3">
            {items.map((item, index) => (
              <div key={item.id} className="border-b border-olive-200 pb-3 text-olive-700">
                <p className="font-semibold text-olive-800">
                  {index + 1}. {item.nombre}
                </p>
                <p className="text-sm">
                  Cantidad: {item.cantidad} · Subtotal: {formatPrice(item.cantidad * item.precio_efectivo)}
                </p>
              </div>
            ))}
          </div>
        </div>

        <aside className="border border-olive-200 bg-cream p-6 h-fit space-y-5">
          <div>
            <label htmlFor="customerName" className="block text-xs tracking-widest text-olive-600 mb-2">
              NOMBRE (OPCIONAL)
            </label>
            <input
              id="customerName"
              type="text"
              value={customerName}
              onChange={(event) => setCustomerName(event.target.value)}
              placeholder="Tu nombre"
              className="w-full px-4 py-3 border border-olive-300 bg-transparent text-olive-700 placeholder-olive-400 focus:outline-none focus:border-olive-700"
            />
          </div>

          <p className="text-olive-800 font-semibold">
            Total estimado (efectivo): {formatPrice(subtotalEfectivo)}
          </p>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            onClick={clearCart}
            className="block text-center bg-terracota text-cream px-6 py-3 tracking-widest text-sm hover:bg-olive-600 transition-colors"
          >
            ENVIAR PEDIDO POR WHATSAPP
          </a>

          <Link
            href="/carrito"
            className="block text-center border border-olive-300 text-olive-700 px-6 py-3 tracking-widest text-sm hover:bg-olive-100 transition-colors"
          >
            VOLVER AL CARRITO
          </Link>
        </aside>
      </div>
    </div>
  );
}

