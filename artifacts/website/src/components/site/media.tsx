import { images, type PhotoKey } from '@/content/images';
import type { ComponentType, SVGProps } from 'react';
import { trustedBy } from '@/content/trusted-by';

export const hasPhoto = (k: PhotoKey) => !!images[k];

/** Renders a configured real photo, or nothing. Never a placeholder. */
export function Photo({ id, className = '', priority = false }: { id: PhotoKey; className?: string; priority?: boolean }) {
  const p = images[id];
  if (!p) return null;
  return (
    <figure className={`photo-frame ${className}`}>
      <img src={p.src} alt={p.alt} loading={priority ? 'eager' : 'lazy'} decoding="async" />
      {p.credit && <figcaption className="sr-only">{p.credit}</figcaption>}
    </figure>
  );
}

/** Real logos when provided in content/trusted-by.ts; otherwise clearly-labelled placeholder boxes. */
export function TrustedBy() {
  return (
    <section aria-labelledby="trusted-title" className="py-16 md:py-20">
      <div className="container-wide">
        <h2 id="trusted-title" className="text-center">Trusted by businesses worldwide</h2>
        {trustedBy.length > 0 ? (
          <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            {trustedBy.map((l) => <li key={l.name}><img src={l.src} alt={l.name} className="h-10 w-auto opacity-80" loading="lazy" /></li>)}
          </ul>
        ) : (
          <>
            <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5" aria-label="Client logo placeholders">
              {[1, 2, 3, 4, 5].map((n) => <li key={n} className="flex h-20 items-center justify-center rounded-lg border border-dashed border-[hsl(var(--input))] bg-white/60 text-base text-[hsl(var(--body))]">Logo {n}</li>)}
            </ul>
            <p className="mt-4 text-center text-sm">Placeholder logos. Replace with real client logos in <code>src/content/trusted-by.ts</code> before launch.</p>
          </>
        )}
      </div>
    </section>
  );
}

/** Editorial image: the real photo when configured, otherwise a calm navy panel carrying the service's line icon. */
export function ImageSlot({ id, Icon, className = 'aspect-[4/3]' }: { id: PhotoKey; Icon: ComponentType<SVGProps<SVGSVGElement>>; className?: string }) {
  if (hasPhoto(id)) return <Photo id={id} className={className} />;
  return <div className={`image-slot flex items-center justify-center ${className}`} aria-hidden="true"><Icon className="h-24 w-24 text-[#F2F0E9]/55 md:h-32 md:w-32" strokeWidth={1} /></div>;
}
