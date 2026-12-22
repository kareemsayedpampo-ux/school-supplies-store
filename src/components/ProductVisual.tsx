import { useState } from 'react';
import { Package } from 'lucide-react';
import type { Product, ProductIconKey } from '../data/products';

interface ProductVisualProps {
  product: Product;
  className?: string;
}

function CustomStationeryIllustration({ iconKey }: { iconKey: ProductIconKey }) {
  switch (iconKey) {
    case 'backpack-pro':
      return (
        <svg viewBox="0 0 180 140" className="w-40 h-32" fill="none" aria-hidden="true">
          <rect x="48" y="34" width="84" height="88" rx="18" fill="#1E5A8A" />
          <path d="M68 34V24C68 18.5 72.5 14 78 14H102C107.5 14 112 18.5 112 24V34" stroke="#17466C" strokeWidth="6" strokeLinecap="round" />
          <rect x="60" y="72" width="60" height="36" rx="10" fill="#2A6CA0" />
          <path d="M58 58H122" stroke="#E8F1F8" strokeWidth="3" strokeLinecap="round" />
          <rect x="96" y="54" width="8" height="14" rx="2" fill="#E68A47" />
          <rect x="68" y="84" width="44" height="3" rx="1.5" fill="#E8F1F8" />
          <rect x="38" y="68" width="10" height="38" rx="5" fill="#17466C" />
          <rect x="132" y="68" width="10" height="38" rx="5" fill="#17466C" />
        </svg>
      );

    case 'notebook-lined':
      return (
        <svg viewBox="0 0 180 140" className="w-40 h-32" fill="none" aria-hidden="true">
          <rect x="52" y="18" width="82" height="104" rx="6" fill="#1E5A8A" />
          <rect x="48" y="18" width="12" height="104" rx="3" fill="#154166" />
          <rect x="68" y="34" width="52" height="20" rx="3" fill="#FFFFFF" opacity="0.92" />
          <rect x="74" y="42" width="32" height="3" rx="1.5" fill="#1E5A8A" opacity="0.5" />
          <path d="M134 38H142V54H134V38Z" fill="#E68A47" />
          <path d="M134 60H142V76H134V60Z" fill="#7BAFD4" />
          <path d="M134 82H142V98H134V82Z" fill="#F6C296" />
          <rect x="68" y="102" width="52" height="3" rx="1.5" fill="#FFFFFF" opacity="0.35" />
        </svg>
      );

    case 'sticky-notes':
      return (
        <svg viewBox="0 0 180 140" className="w-40 h-32" fill="none" aria-hidden="true">
          <rect x="36" y="42" width="54" height="54" rx="4" transform="rotate(-6 36 42)" fill="#7BAFD4" />
          <rect x="86" y="28" width="58" height="58" rx="4" transform="rotate(5 86 28)" fill="#F7C59F" />
          <rect x="60" y="54" width="58" height="58" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <rect x="60" y="54" width="58" height="14" rx="4" fill="#1E5A8A" />
          <path d="M72 80H106M72 90H98M72 100H90" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'highlighters':
      return (
        <svg viewBox="0 0 180 140" className="w-40 h-32" fill="none" aria-hidden="true">
          {[
            { x: 40, body: '#F6B88C', cap: '#D9722E' },
            { x: 64, body: '#98C4E3', cap: '#1E5A8A' },
            { x: 88, body: '#A7D7C5', cap: '#2E7D63' },
            { x: 112, body: '#F7D794', cap: '#C9962B' },
          ].map((pen) => (
            <g key={pen.x}>
              <rect x={pen.x} y="38" width="18" height="76" rx="4" fill={pen.body} />
              <rect x={pen.x + 2} y="24" width="14" height="18" rx="3" fill={pen.cap} />
              <rect x={pen.x} y="82" width="18" height="10" fill="#FFFFFF" opacity="0.55" />
            </g>
          ))}
        </svg>
      );

    case 'gel-pens':
      return (
        <svg viewBox="0 0 180 140" className="w-40 h-32" fill="none" aria-hidden="true">
          {[
            { x: 44, y: 26, rot: -10, color: '#1E5A8A' },
            { x: 76, y: 20, rot: -3, color: '#2B6FA3' },
            { x: 108, y: 24, rot: 7, color: '#E07A33' },
          ].map((p, idx) => (
            <g key={idx} transform={`rotate(${p.rot} ${p.x + 7} 70)`}>
              <rect x={p.x} y={p.y} width="14" height="82" rx="7" fill={p.color} />
              <path d={`M${p.x + 2} ${p.y + 78}L${p.x + 7} ${p.y + 98}L${p.x + 12} ${p.y + 78}H${p.x + 2}Z`} fill="#334155" />
              <rect x={p.x + 14} y={p.y + 12} width="3" height="24" rx="1.5" fill="#CBD5E1" />
              <rect x={p.x + 4} y={p.y + 52} width="6" height="20" rx="2" fill="#FFFFFF" opacity="0.25" />
            </g>
          ))}
        </svg>
      );

    case 'calculator':
      return (
        <svg viewBox="0 0 180 140" className="w-40 h-32" fill="none" aria-hidden="true">
          <rect x="52" y="14" width="76" height="112" rx="10" fill="#1E5A8A" />
          <rect x="62" y="26" width="56" height="26" rx="4" fill="#DCE9F3" />
          <path d="M72 42H108" stroke="#1E5A8A" strokeWidth="3" strokeLinecap="round" opacity="0.65" />
          {[0, 1, 2, 3].map((row) =>
            [0, 1, 2, 3].map((col) => {
              const isEquals = row === 3 && col === 3;
              return (
                <rect
                  key={`${row}-${col}`}
                  x={62 + col * 15}
                  y={62 + row * 14}
                  width="11"
                  height="9"
                  rx="2.5"
                  fill={isEquals ? '#E68A47' : '#FFFFFF'}
                  opacity={isEquals ? 1 : 0.85}
                />
              );
            }),
          )}
        </svg>
      );

    case 'bottle':
      return (
        <svg viewBox="0 0 180 140" className="w-40 h-32" fill="none" aria-hidden="true">
          <rect x="74" y="14" width="32" height="14" rx="4" fill="#E68A47" />
          <path d="M70 30C70 28 71.8 26 74 26H106C108.2 26 110 28 110 30V38C110 42 118 46 118 54V112C118 119.7 111.7 126 104 126H76C68.3 126 62 119.7 62 112V54C62 46 70 42 70 38V30Z" fill="#1E5A8A" />
          <rect x="62" y="64" width="56" height="26" fill="#EDF4FA" opacity="0.22" />
          <path d="M106 20C114 20 118 28 114 36" stroke="#17466C" strokeWidth="3.5" strokeLinecap="round" />
          <rect x="72" y="54" width="6" height="58" rx="3" fill="#FFFFFF" opacity="0.25" />
        </svg>
      );
  }
}

export function ProductVisual({ product, className = '' }: ProductVisualProps) {
  const [failed, setFailed] = useState(false);

  if (product.image && !failed) {
    return (
      <div className={`overflow-hidden bg-[var(--store-studio)] ${className}`}>
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
        />
      </div>
    );
  }

  return (
    <div
      className={`flex items-center justify-center bg-[var(--store-studio)] ${className}`}
      role="img"
      aria-label={product.name}
    >
      {product.iconKey ? (
        <div className="transition-transform duration-300 ease-out group-hover:scale-105">
          <CustomStationeryIllustration iconKey={product.iconKey} />
        </div>
      ) : (
        <Package className="w-12 h-12 text-[var(--store-blue)] opacity-50" strokeWidth={1.5} />
      )}
    </div>
  );
}
