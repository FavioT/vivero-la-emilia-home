'use client';

import { useRef, useEffect } from 'react';
import QR from 'qrcode';

export default function QRGenerator({ plantaId, plantaNombre }) {
  const qrRef = useRef();
  
  const qrUrl = typeof window !== 'undefined' 
    ? `${window.location.origin}/planta/${plantaId}`
    : `https://tudominio.com/planta/${plantaId}`;

  const downloadQR = async () => {
    try {
      const canvas = await QR.toCanvas(qrRef.current, qrUrl, {
        width: 220,
        margin: 1,
        color: {
          dark: '#3D2C28',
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
    if (qrRef.current) {
      QR.toCanvas(qrRef.current, qrUrl, {
        width: 220,
        margin: 1,
        color: {
          dark: '#3D2C28',
          light: '#ffffff'
        }
      }).catch(err => console.error('Error generating QR:', err));
    }
  }, [qrUrl]);

  return (
    <div className="flex flex-col items-center gap-6 p-8 bg-cream border border-brown-200">
      <h3 className="font-serif text-xl text-brown-800 tracking-wide uppercase">
        Código QR
      </h3>
      
      <div className="p-4 bg-white border border-brown-300">
        <canvas ref={qrRef} />
      </div>

      <p className="text-sm text-brown-700 text-center leading-relaxed">
        Escanea para ver los cuidados de esta planta
      </p>

      <button
        onClick={downloadQR}
        className="bg-brown-800 hover:bg-brown-700 text-cream px-6 py-3 transition-colors tracking-widest text-xs"
      >
        DESCARGAR QR
      </button>

      <p className="text-xs text-brown-600 mt-2 font-mono break-all max-w-xs text-center">
        {qrUrl}
      </p>
    </div>
  );
}
