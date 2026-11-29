import React from 'react';
import type { DireccionFlecha, SimboloHilo, TipoPictograma } from './datos-checkpoints';

export function IconoSimboloHilo({
  simbolo,
  color,
  size = 54,
}: {
  simbolo: SimboloHilo | string;
  color: string;
  size?: number;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      {simbolo === 'triangulo' && <polygon points="24,4 44,42 4,42" fill={color} />}
      {simbolo === 'circulo' && <circle cx="24" cy="24" r="20" fill={color} />}
      {simbolo === 'cuadrado' && <rect x="5" y="5" width="38" height="38" rx="4" fill={color} />}
    </svg>
  );
}

export function IconoFlecha({
  direccion,
  size = 48,
}: {
  direccion: DireccionFlecha | string;
  size?: number;
}) {
  if (direccion === 'destino') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <polyline points="20 6 9 17 4 12" />
      </svg>
    );
  }

  const rotacion: Record<string, number> = {
    subir: 0,
    arriba: 0,
    recto: 0,
    derecha: 90,
    abajo: 180,
    izquierda: -90,
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ transform: `rotate(${rotacion[direccion] ?? 0}deg)` }}
      aria-hidden="true"
    >
      <line x1="12" y1="20" x2="12" y2="4" />
      <polyline points="5 11 12 4 19 11" />
    </svg>
  );
}

export function Pictograma({
  tipo,
  size = 92,
}: {
  tipo: TipoPictograma | string;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      stroke="#111827"
      strokeWidth="3.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="picto-marco"
    >
      <rect
        x="2"
        y="2"
        width="76"
        height="76"
        rx="14"
        fill="#FFFFFF"
        stroke="#111827"
        strokeWidth="3.5"
      />

      {(tipo === 'kiosco' || tipo === 'entrada') && (
        <>
          <rect x="23" y="12" width="34" height="26" rx="3" fill="#DBEAFE" />
          <line x1="29" y1="21" x2="51" y2="21" />
          <line x1="29" y1="29" x2="44" y2="29" />
          <rect x="28" y="38" width="24" height="28" fill="#E5E7EB" />
          <rect x="33" y="45" width="14" height="5" fill="#111827" />
        </>
      )}

      {tipo === 'ascensor' && (
        <>
          <rect x="18" y="20" width="44" height="48" fill="#E5E7EB" />
          <line x1="40" y1="20" x2="40" y2="68" />
          <polyline points="28 14 33 8 38 14" />
          <polyline points="42 8 47 14 52 8" />
          <circle cx="29" cy="37" r="4" fill="#111827" />
          <path d="M23 56 V45 H35 V56" fill="#1D4ED8" />
        </>
      )}

      {tipo === 'escaleras' && (
        <>
          <polyline points="16 62 30 62 30 48 44 48 44 34 58 34 58 20 66 20" strokeWidth="4.2" />
          <line x1="22" y1="36" x2="42" y2="16" stroke="#1D4ED8" strokeWidth="4" />
          <polyline points="32 16 42 16 42 26" stroke="#1D4ED8" strokeWidth="4" />
        </>
      )}

      {tipo === 'cafeteria' && (
        <>
          <path d="M20 34 H50 V48 A14 14 0 0 1 36 62 H34 A14 14 0 0 1 20 48 Z" fill="#FEF3C7" />
          <path d="M50 37 H57 A6 6 0 0 1 57 49 H50" />
          <line x1="29" y1="18" x2="29" y2="26" />
          <line x1="36" y1="16" x2="36" y2="26" />
          <line x1="43" y1="18" x2="43" y2="26" />
        </>
      )}

      {tipo === 'pasillo' && (
        <>
          <line x1="14" y1="66" x2="30" y2="18" />
          <line x1="66" y1="66" x2="50" y2="18" />
          <line x1="40" y1="62" x2="40" y2="30" stroke="#1D4ED8" strokeWidth="4.5" />
          <polyline points="32 38 40 30 48 38" stroke="#1D4ED8" strokeWidth="4.5" />
        </>
      )}

      {tipo === 'consulta' && (
        <>
          <rect x="22" y="14" width="36" height="52" rx="2" fill="#FFEDD5" />
          <rect x="30" y="22" width="20" height="10" fill="#FFFFFF" />
          <circle cx="51" cy="43" r="3" fill="#111827" />
        </>
      )}

      {tipo === 'seguir-recto' && (
        <>
          <circle cx="40" cy="18" r="6" fill="#111827" />
          <path d="M40 26 V46 L31 64 M40 46 L49 64 M28 36 L40 30 L52 36" strokeWidth="4.5" />
        </>
      )}

      {tipo === 'subir-ascensor' && (
        <>
          <rect x="16" y="18" width="30" height="46" fill="#DBEAFE" />
          <line x1="56" y1="60" x2="56" y2="20" stroke="#C2410C" strokeWidth="5" />
          <polyline points="48 28 56 20 64 28" stroke="#C2410C" strokeWidth="5" />
        </>
      )}

      {tipo === 'girar-derecha' && (
        <path
          d="M26 62 V36 Q26 26 36 26 H58 M48 16 L58 26 L48 36"
          stroke="#111827"
          strokeWidth="5.5"
        />
      )}

      {tipo === 'girar-izquierda' && (
        <path
          d="M54 62 V36 Q54 26 44 26 H22 M32 16 L22 26 L32 36"
          stroke="#111827"
          strokeWidth="5.5"
        />
      )}

      {tipo === 'esperar-sentado' && (
        <>
          <circle cx="34" cy="20" r="6" fill="#111827" />
          <path d="M34 28 V45 H50 V62 M24 36 V62 H44" strokeWidth="4.5" />
        </>
      )}
    </svg>
  );
}

/* Alias compatible con Kiosco, PantallaRuta y SenalesHito */
export const PictogramaHito = Pictograma;

export function PictogramaAyuda({ size = 48 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="22" cy="18" r="6" fill="currentColor" />
      <path d="M12 52 V34 Q12 28 22 28 Q32 28 32 34 V52" />
      <circle cx="46" cy="22" r="11" fill="#FDE047" stroke="#111827" strokeWidth="3" />
      <text
        x="46"
        y="27"
        textAnchor="middle"
        fill="#111827"
        fontSize="16"
        fontWeight="900"
        stroke="none"
      >
        ?
      </text>
    </svg>
  );
}

export function QrSimulado({ valor, size = 76 }: { valor: string; size?: number }) {
  const celdas = Array.from(
    { length: 25 },
    (_, i) => (valor.charCodeAt(i % valor.length) + i * 7) % 2 === 0
  );
  return (
    <svg width={size} height={size} viewBox="0 0 50 50" role="img" aria-label={`QR ${valor}`}>
      <rect width="50" height="50" fill="#FFFFFF" stroke="#111827" strokeWidth="2.5" />
      {celdas.map((on, i) =>
        on ? (
          <rect
            key={i}
            x={(i % 5) * 8 + 5}
            y={Math.floor(i / 5) * 8 + 5}
            width="7"
            height="7"
            fill="#111827"
          />
        ) : null
      )}
    </svg>
  );
}