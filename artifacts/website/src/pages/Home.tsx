import { ArrowUpRight } from 'lucide-react';
import { Layout, BrandMark } from '@/components/site/layout';
import { Photo, hasPhoto } from '@/components/site/media';
import { CarIcon, ContainerIcon, TruckIcon, WarehouseIcon } from '@/components/site/icons';
import { images } from '@/content/images';
import { trustedBy } from '@/content/trusted-by';
import { company } from '@/lib/company';
import { openEnquiry, storeUrl } from '@/lib/config';

const services = [
  { n: '01', Icon: TruckIcon, title: <>Freight, <em>coordinated</em></>, body: 'Air, sea and road freight arranged around your cargo, timeline and destination. Tell us the route and we reply with a proposal. Nothing is priced automatically.', service: 'Commercial cargo', more: '/services#logistics' },
  { n: '02', Icon: ContainerIcon, title: <>Import &amp; export, <em>without the guesswork</em></>, body: 'Supplier and buyer coordination, shipping and customs documentation, and delivery, handled as one conversation instead of five.', service: 'Import goods', more: '/services#import-export' },
  { n: '03', Icon: CarIcon, title: <>Vehicles, <em>sourced and shipped</em></>, body: 'Sourcing and purchase assistance, documentation, international shipping, and port and customs coordination. Every vehicle is handled by request; we list no inventory.', service: 'Vehicle sourcing request', more: '/services#cars' },
  { n: '04', Icon: WarehouseIcon, title: <>Fulfillment &amp; <em>customs support</em></>, body: 'Receiving, storage, picking, packing and dispatch, with documentation coordination alongside. We are not a government authority and grant no customs approvals.', service: 'Fulfillment & warehousing', more: '/services#logistics' },
];

const stores: { name: string; note: string; href: string; external?: boolean }[] = [
  { name: 'General Store', note: 'Everyday essentials on Shopify. Open now.', href: storeUrl, external: true },
  { name: 'Auto', note: 'Cars, parts and vehicle sourcing. Coming soon.', href: '/store#auto' },
  { name: 'Machinery', note: 'Industrial machinery and spare parts. Coming soon.', href: '/store#machinery' },
];

const stated: [string, string][] = [
  ['Who we are', `${company.name}, a U.S. company based in Albuquerque, New Mexico. We coordinate freight, vehicles, documentation and related services with partners.`],
  ['How to reach us', 'Send a request through the quote form, or write to us by email or phone. We reply by email. No quote is generated automatically.'],
  ['What we do not do', 'We are not a government authority or a bank. We cannot guarantee visa approval or customs outcomes, and we do not offer live shipment tracking yet.'],
  ['Policies', 'Privacy and terms pages are not published yet. We will not collect more than you send us in a request.'],
];

/** Homepage: five sections — hero, services, stores, trust, final call to action (footer lives in Layout). */
export default function Home() {
  const hero = images.hero;
  const showStorePhotos = hasPhoto('stores1') || hasPhoto('stores2');
  return (
    <Layout dark hideBrand>
      {/* 1 · Hero */}
      <section className="hero-full" aria-labelledby="hero-title">
        {hero && <div className="hero-media"><img src={hero.src} alt={hero.alt} fetchPriority="high" /></div>}
        <div className="container-wide flex flex-1 items-center justify-center pt-28 text-center" aria-hidden="true"><BrandMark className="!text-4xl md:!text-6xl !text-[#F2F0E9]" /></div>
        <div className="container-wide grid gap-8 pb-14 md:grid-cols-12 md:pb-24">
          <div className="md:col-span-8">
            <h1 id="hero-title">Global logistics,<br /><em>simplified.</em></h1>
            <p className="mt-6 max-w-xl text-lg md:text-xl">Freight, import and export, vehicles, fulfillment and customs support, coordinated by one team across the markets your business depends on.</p>
          </div>
          <div className="flex flex-col items-stretch gap-3 sm:flex-row md:col-span-4 md:flex-col md:items-start md:justify-end lg:flex-row lg:items-end">
            <button type="button" onClick={() => openEnquiry()} className="button-primary hero-button" data-testid="link-hero-contact">Get a Quote</button>
            <a href="/services#tracking" className="button-secondary !border-[#F2F0E9]/50 !text-[#F2F0E9] hover:!bg-[#F2F0E9] hover:!text-[#172C3B]" data-testid="link-hero-track">Track Shipment</a>
          </div>
        </div>
      </section>

      {/* 2 · Services */}
      <section id="capabilities" aria-labelledby="services-title" className="bg-[#F2F0E9] py-24 md:py-36">
        <div className="container-wide">
          <div className="grid gap-6 md:grid-cols-12">
            <h2 id="services-title" className="md:col-span-8">What we <em>move</em>, and how we make it simple.</h2>
          </div>
          <div className="mt-16 space-y-16 md:mt-24 md:space-y-24">
            {services.map((s, i) => (
              <article key={s.n} className={`reveal-on-scroll grid items-start gap-6 md:grid-cols-12 md:gap-10 ${i % 2 ? 'md:pl-[8%]' : ''}`}>
                <div className="flex items-center gap-5 md:col-span-3"><span className="numeral">{s.n}</span><s.Icon className="h-14 w-14 text-[#172C3B] md:h-16 md:w-16" /></div>
                <div className="md:col-span-5"><h3 className="text-3xl md:text-4xl">{s.title}</h3></div>
                <div className="md:col-span-4">
                  <p>{s.body}</p>
                  <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
                    <button type="button" onClick={() => openEnquiry({ service: s.service })} className="service-detail-toggle font-medium text-[#172C3B]">Make a request</button>
                    <a href={s.more} className="service-detail-toggle">Learn more</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3 · Stores */}
      <section id="store" aria-labelledby="stores-title" className="on-navy bg-[#172C3B] py-24 md:py-36">
        <div className="container-wide grid items-center gap-14 lg:grid-cols-12">
          {showStorePhotos && (
            <div className="relative lg:col-span-5" aria-hidden={false}>
              <Photo id="stores1" className="aspect-[4/3] w-[78%]" />
              <Photo id="stores2" className="-mt-12 ml-auto aspect-[4/3] w-[72%]" />
            </div>
          )}
          <div className={showStorePhotos ? 'lg:col-span-7' : 'lg:col-span-9'}>
            <h2 id="stores-title">Three stores, <em>one team</em> behind them.</h2>
            <ul className="mt-12 space-y-8">
              {stores.map((s, i) => (
                <li key={s.name}>
                  <a href={s.href} {...(s.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="group flex items-baseline gap-5" data-testid={`store-${s.name.toLowerCase().replace(/\s/g, '-')}`}>
                    <span className="numeral">{String(i + 1).padStart(2, '0')}</span>
                    <span className="flex-1"><span className="block font-display text-3xl text-[#F2F0E9] transition-colors group-hover:text-[#B58A62] md:text-5xl">{s.name}</span><span className="mt-1 block text-base">{s.note}</span></span>
                    <ArrowUpRight className="h-6 w-6 shrink-0 text-[#B58A62] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                    {s.external && <span className="sr-only"> (opens in a new tab)</span>}
                  </a>
                </li>
              ))}
            </ul>
            <a href="/store" className="button-secondary mt-12" data-testid="link-store-directory">View the store directory</a>
          </div>
        </div>
      </section>

      {/* 4 · Honest trust */}
      <section aria-labelledby="trust-title" className="bg-[#F2F0E9] py-24 md:py-36">
        <div className="container-wide">
          <h2 id="trust-title" className="max-w-2xl">Trust, <em>stated plainly.</em></h2>
          <p className="lead mt-6 max-w-xl">No invented statistics, no borrowed logos. Here is what we are and what we are not.</p>
          <dl className="mt-16 grid gap-x-20 gap-y-12 md:grid-cols-2">
            {stated.map(([t, d]) => <div key={t} className="reveal-on-scroll"><dt className="font-display text-2xl italic text-[#172C3B]">{t}</dt><dd className="mt-3">{d}</dd></div>)}
          </dl>
          {trustedBy.length > 0 && (
            <div className="mt-20"><p className="text-[#718078]">Clients who have agreed to be named</p><ul className="mt-6 flex flex-wrap items-center gap-x-12 gap-y-6">{trustedBy.map((l) => <li key={l.name}><img src={l.src} alt={l.name} className="h-10 w-auto" loading="lazy" /></li>)}</ul></div>
          )}
        </div>
      </section>

      {/* 5 · Final call to action */}
      <section aria-labelledby="cta-title" className="on-navy bg-[#172C3B] py-24 text-center md:py-36">
        <div className="container-wide">
          <h2 id="cta-title" className="mx-auto max-w-3xl">Let's plan your <em>route.</em></h2>
          <p className="lead mx-auto mt-6 max-w-xl">Tell us what you are shipping and where it needs to go. We reply by email with a proposal.</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button type="button" onClick={() => openEnquiry()} className="button-primary" data-testid="button-final-cta">Get a Quote</button>
            <a href="/contact" className="button-secondary">Contact details</a>
          </div>
          <p className="mt-10 text-base"><a href={`mailto:${company.email}`} className="underline decoration-[#B58A62] underline-offset-4">{company.email}</a> <span aria-hidden className="mx-2">·</span> <a href={company.phoneHref} className="underline decoration-[#B58A62] underline-offset-4">{company.phone}</a></p>
        </div>
      </section>
    </Layout>
  );
}
