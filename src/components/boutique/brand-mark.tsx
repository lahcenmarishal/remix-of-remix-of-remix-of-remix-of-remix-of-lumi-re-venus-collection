// Served from public/ so the mark works on any host (Lovable, Vercel, …),
// not only on Lovable's /__l5e asset CDN.
const src = '/images/set-shine-logo.png';

/** The Set & Shine monogram logo: gold medallion over burgundy lettering. */
export function BrandMark({ className = '', label, decorative = false }: { className?: string; label: string; decorative?: boolean }) {
  return <img
    src={src}
    alt={decorative ? '' : label}
    aria-hidden={decorative || undefined}
    className={`brand-mark${className ? ` ${className}` : ''}`}
    width={1024}
    height={1024}
  />;
}
