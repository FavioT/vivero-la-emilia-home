'use client';

import { useRef, useEffect, useState } from 'react';
import QR from 'qrcode';

export default function QRGenerator({ plantaId, plantaNombre }) {
  const qrRef = useRef();
  // El origen solo se conoce en el cliente: se toma después de montar para
  // evitar diferencias de hidratación entre el HTML del servidor y el cliente.
  const [origin, setOrigin] = useState('');

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  // El QR lleva a la vista solo de cuidados (sin precios ni compra).
  const qrUrl = origin ? `${origin}/cuidados/${plantaId}` : '';

  const downloadQR = async () => {
    if (!qrUrl) return;
    try {
      const canvas = await QR.toCanvas(qrRef.current, qrUrl, {
        width: 220,
        margin: 1,
        color: {
          dark: '#4A5D23',
          light: '#ffffff'
        }
      });
      
      const image = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = image;
      link.download = `qr-${plantaNombre.replace(/\s+/g, '-')}.png`;
      link.click();
    } catch (err) {
      console.error('Error generating QR:', err);
    }
  };

  // Generate QR on mount
  useEffect(() => {
    if (qrRef.current && qrUrl) {
      QR.toCanvas(qrRef.current, qrUrl, {
        width: 220,
        margin: 1,
        color: {
          dark: '#4A5D23',
          light: '#ffffff'
        }
      }).catch(err => console.error('Error generating QR:', err));
    }
  }, [qrUrl]);

  return (
    <div className="flex flex-col items-center gap-6 p-8 bg-cream border border-olive-200">
      <h3 className="font-serif text-xl text-olive-600 tracking-wide uppercase">
        Código QR
      </h3>
      
      <div className="p-4 bg-white border border-olive-200">
        <canvas ref={qrRef} />
      </div>

      <p className="text-sm text-olive-600 text-center leading-relaxed">
        Escanea para ver los cuidados de esta planta
      </p>

      <button
        onClick={downloadQR}
        className="bg-terracota hover:bg-olive-600 text-cream px-6 py-3 transition-colors tracking-widest text-xs"
      >
        DESCARGAR QR
      </button>

      <p className="text-xs text-olive-500 mt-2 font-mono break-all max-w-xs text-center">
        {qrUrl}
      </p>
    </div>
  );
}
