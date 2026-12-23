// Color real de cada nombre de color del catálogo (hex).
const coloresHex = {
  Amarillo: '#F2D03B',
  Arena: '#E3CFAA',
  Barro: '#A9714B',
  Blanco: '#FFFFFF',
  Bordo: '#7B1E2B',
  Bronce: '#B07D3E',
  Cemento: '#A7A9AC',
  Chocolate: '#5C3A21',
  Cobre: '#B87333',
  Coral: '#FF7F50',
  Cromo: '#C9CCD1',
  Dorado: '#D4AF37',
  Fuscia: '#D6247B',
  Gris: '#8C8C8C',
  Musgo: '#8A9A5B',
  Naranja: '#F28C28',
  Negro: '#1F1F1F',
  Rojo: '#C62828',
  Rosa: '#F4A6BD',
  Terra: '#C36B3F',
  Terracota: '#C17A54',
  Turquesa: '#40E0D0',
  Verde: '#2E7D32',
  'Verde claro': '#A5D6A7',
  'Verde manzana': '#8DC63F',
  'Verde metal': '#5F7F6B',
  'Verde pastel': '#B9DFC1',
  Violeta: '#7E57C2',
  'Óxido': '#A0522D',
};

// "Surtido" = varios colores: se muestra con un chip neutro y un punto de varios colores.
export const degradadoSurtido =
  'conic-gradient(#F2D03B, #FF7F50, #D6247B, #7E57C2, #40E0D0, #8DC63F, #F28C28, #C62828, #FFFFFF, #1F1F1F, #F2D03B)';

export const esSurtido = (nombre) => nombre.trim() === 'Surtido';

const normalizar = (nombre) => nombre.trim();

// Devuelve estilos inline para un chip de color.
export const estiloColor = (nombre) => {
  const n = normalizar(nombre);

  if (n === 'Surtido') {
    return { background: '#F2F4EC', color: '#2F3B15', borderColor: '#617A35' };
  }

  if (n === 'Traslúcido') {
    return { background: 'rgba(255,255,255,0.35)', color: '#2F3B15', borderColor: '#2F3B15', borderStyle: 'dashed' };
  }

  const hex = coloresHex[n];
  if (!hex) {
    return { background: '#E0E6CE', color: '#2F3B15', borderColor: '#A0B472' };
  }

  return { background: hex, color: contrasteTexto(hex), borderColor: hex };
};

// Texto oscuro sobre colores claros y blanco sobre colores oscuros.
const contrasteTexto = (hex) => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const luminancia = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminancia > 0.6 ? '#1F1F1F' : '#FFFFFF';
};
