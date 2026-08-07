'use client';

import QRCode from 'qrcode.react';
import { useRef } from 'react';

export default function QRGenerator({ plantaId, plantaNombre }) {
  const qrRef = useRef();
  
  const qrUrl = typeof window !== 'undefined' 
    ? `${window.location.origin}/planta/${plantaId}`
    : `https://tudominio.com/planta/${plantaId}`;

  const downloadQR = () => {
    const canvas = qrRef.current?.querySelector('canvas');
    if (canvas) {
      const image = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = image;
      link.download = `qr-${plantaNombre.replace(/\s+/g, '-')}.png`;
      link.click();
    }
  };

  return (
    <div className="flex flex-col items-center gap-6 p-8 bg-cream border border-brown-200">
      <h3 className="font-serif text-xl text-brown-800 tracking-wide uppercase">
        Código QR
      </h3>
      
      <div ref={qrRef} className="p-4 bg-white border border-brown-300">
        <QRCode
          value={qrUrl}
          size={220}
          level="H"
          includeMargin={true}
          fgColor="#3D2C28"
          bgColor="#ffffff"
        />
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
