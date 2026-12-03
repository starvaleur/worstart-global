import type { SVGProps } from 'react';

/** Original line-art icons (1.5px stroke, currentColor). */
const base = (p: SVGProps<SVGSVGElement>) => ({ viewBox: '0 0 64 64', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true, ...p });

export const TruckIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}><path d="M6 18h30v26H6z" /><path d="M36 26h12l8 9v9H36z" /><circle cx="17" cy="46" r="5" /><circle cx="46" cy="46" r="5" /><path d="M41 30h6l4 5h-10z" /></svg>
);
export const ContainerIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}><path d="M8 24h48v24H8z" /><path d="M16 24v24M24 24v24M32 24v24M40 24v24M48 24v24" /><path d="M20 14l-6 5 6 5M44 10l6 5-6 5" /><path d="M14 19h20M30 15h20" /></svg>
);
export const CarIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}><path d="M8 38l5-12a5 5 0 0 1 4.6-3h28.8a5 5 0 0 1 4.6 3l5 12" /><path d="M6 38h52v10H6z" /><circle cx="18" cy="48" r="5" /><circle cx="46" cy="48" r="5" /><path d="M16 31h32" /></svg>
);
export const WarehouseIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}><path d="M6 26L32 10l26 16v26H6z" /><path d="M20 52V34h24v18" /><path d="M20 40h24M20 46h24" /></svg>
);
export const CustomsIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}><path d="M14 8h26l10 10v38H14z" /><path d="M40 8v10h10" /><path d="M22 28h20M22 36h14" /><circle cx="40" cy="44" r="6" /><path d="M44.5 48.5L52 56" /></svg>
);
