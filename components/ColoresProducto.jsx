'use client';

import { estiloColor, esSurtido, degradadoSurtido } from '../lib/colores';

const MAX_CHIPS_CARD = 6;

function ChipList({ items, max }) {
  const visibles = max ? items.slice(0, max) : items;
  const restantes = items.length - visibles.length;

  // Cada chip usa su color real (ver lib/colores.js).
  const base = 'inline-block px-2.5 py-0.5 text-xs tracking-wide border-2';

  return (
    <div className="flex flex-wrap gap-1.5">
      {visibles.map((color) => (
        <span
          key={color}
          title={color}
          className={`${base} inline-flex items-center gap-1.5`}
          style={estiloColor(color)}
        >
          {esSurtido(color) && (
            <span
              aria-hidden="true"
              className="inline-block w-2.5 h-2.5 rounded-full border border-olive-600"
              style={{ background: degradadoSurtido }}
            />
          )}
          {color}
        </span>
      ))}
      {restantes > 0 && (
        <span className={`${base} bg-cream text-olive-700 border-olive-300`}>+{restantes}</span>
      )}
    </div>
  );
}

/**
 * Muestra los colores de un producto:
 * - disponibles: colores con stock en este momento.
 * - colores: colores en los que se puede adquirir el producto.
 * variant "card" es compacto (para el catálogo); "detalle" muestra todo.
 */
export default function ColoresProducto({ disponibles = [], colores = [], variant = 'detalle' }) {
  if (!disponibles.length && !colores.length) return null;

  const compacto = variant === 'card';
  const max = compacto ? MAX_CHIPS_CARD : null;
  const labelClass = 'text-[11px] tracking-widest uppercase text-olive-600 font-semibold mb-1.5';

  return (
    <div className={compacto ? 'space-y-2' : 'space-y-4'}>
      {disponibles.length > 0 && (
        <div>
          <p className={labelClass}>Disponibles ahora</p>
          <ChipList items={disponibles} max={max} />
        </div>
      )}
      {colores.length > 0 && (
        <div>
          <p className={labelClass}>Se puede adquirir en</p>
          <ChipList items={colores} max={max} />
        </div>
      )}
    </div>
  );
}
