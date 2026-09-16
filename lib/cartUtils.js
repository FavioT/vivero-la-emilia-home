export const WHATSAPP_NUMBER = '5493413275486';

export const formatPrice = (precio) => {
  if (precio == null) return '-';
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    minimumFractionDigits: 0,
  }).format(precio);
};

export const buildWhatsAppOrderText = ({ items, total, customerName }) => {
  const orderLines = items.map((item, index) => {
    const subtotal = item.cantidad * item.precio_efectivo;
    return `${index + 1}. ${item.nombre} x${item.cantidad} - ${formatPrice(subtotal)}`;
  });

  const nameLine = customerName?.trim() ? `Cliente: ${customerName.trim()}\n` : '';

  return [
    'Hola! Quiero realizar este pedido de Vivero La Emilia:',
    '',
    nameLine,
    ...orderLines,
    '',
    `Total estimado (efectivo): ${formatPrice(total)}`,
  ]
    .filter(Boolean)
    .join('\n');
};

export const buildWhatsAppLink = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

