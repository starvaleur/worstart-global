import { Layout } from '@/components/site/layout';
import { ImageSlot } from '@/components/site/media';
import { Button } from '@/components/site/ds';
import { ContainerIcon, CustomsIcon, TruckIcon, CarIcon } from '@/components/site/icons';
import type { PhotoKey } from '@/content/images';
import { openEnquiry } from '@/lib/config';
import type { ComponentType, ReactNode, SVGProps } from 'react';

const roadmap = [
  { n: '01', when: 'Today', title: <>Coordinating the <em>route</em></>, body: 'Freight, import and export, vehicle sourcing, and customs and documentation support, handled by request through one team. The WORSTART General Store is open on Shopify.' },
  { n: '02', when: 'Next', title: <>Making it <em>visible</em></>, body: 'Auto and Machinery storefronts, a customer dashboard where requests and quotes can be followed, and shipment visibility once a tracking connection exists.' },
  { n: '03', when: 'Later', title: <>Building the <em>ecosystem</em></>, body: 'Payments, a merchant platform and mobility services, described on the Ecosystem page. These are plans, not commitments, and the timing is not fixed.' },
];

interface Guide { id: string; photo: PhotoKey; Icon: ComponentType<SVGProps<SVGSVGElement>>; title: ReactNode; intro: string; steps: string[]; need: string; service: string }
const guides: Guide[] = [
  { id: 'import-export', photo: 'importExport', Icon: ContainerIcon, title: <>Import &amp; <em>export</em></>, intro: 'For businesses and individuals moving goods across borders, in either direction.', steps: ['You send a route brief: origin, destination, goods, timing.', 'We review what the shipment needs: documents, transport mode and the parties involved.', 'We coordinate suppliers or buyers, freight and documentation with our partners.', 'You receive a proposal. Work begins only after you accept it.'], need: 'Goods description, quantities, origin and destination, and your target dates.', service: 'Import goods' },
  { id: 'cargo', photo: 'freight', Icon: TruckIcon, title: <>Cargo &amp; <em>freight</em></>, intro: 'Air, sea and road freight, full or partial container, door-to-door or port-to-port.', steps: ['Tell us weight, volume, cargo type and preferred transport.', 'We compare suitable options and reply with a proposal. No price is generated automatically.', 'We book and coordinate the movement with carriers and partners.', 'We keep you informed by email at the agreed milestones.'], need: 'Weight, volume, cargo type, origin and destination, and your timeline.', service: 'Commercial cargo' },
  { id: 'vehicles', photo: 'vehicles', Icon: CarIcon, title: <>Vehicle <em>sourcing</em></>, intro: 'Help finding, buying, documenting and shipping a vehicle. We list no inventory; every vehicle is handled by request.', steps: ['You describe the vehicle you want and your budget.', 'We look for suitable options and share what we find. Nothing is promised in advance.', 'We assist with purchase paperwork, export and import documents, and port coordination.', 'We coordinate international shipping to your destination.'], need: 'Make, model, year range, budget, destination country and any specifications.', service: 'Vehicle sourcing request' },
  { id: 'customs', photo: 'customs', Icon: CustomsIcon, title: <>Customs &amp; <em>documentation</em></>, intro: 'Professional assistance with the paperwork a shipment needs. We are not a government authority and grant no approvals.', steps: ['We list the documents your shipment typically requires.', 'We help prepare and check commercial invoices, packing lists and related papers.', 'Where applicable, we coordinate with a licensed customs broker.', 'You remain responsible for the accuracy of the information you supply.'], need: 'Invoices, packing lists, product descriptions and any permits already held.', service: 'Customs & documentation' },
];

export default function HowItWorks() {
  return (
    <Layout title="How it works | WORSTART GLOBAL">
      <section className="bg-[#F2F0E9] pb-20 pt-36 md:pb-28 md:pt-44" aria-labelledby="roadmap-title">
        <div className="container-wide">
          <p className="eyebrow">How it works</p>
          <h1 id="roadmap-title" className="mt-4 max-w-4xl">Our <em>roadmap</em> for international trade.</h1>
          <p className="lead mt-8 max-w-2xl">We want cross-border trade between Algeria and the rest of the world to be simpler for businesses and individuals: one team, one conversation, fewer surprises. This is how we are getting there.</p>
          <ol className="mt-20 space-y-16 md:space-y-20">
            {roadmap.map((r, i) => (
              <li key={r.n} className={`reveal-on-scroll grid gap-4 md:grid-cols-12 md:gap-10 ${i % 2 ? 'md:pl-[8%]' : ''}`}>
                <div className="md:col-span-3"><span className="numeral">{r.n}</span><p className="mt-1 text-[#718078]">{r.when}</p></div>
                <h2 className="!text-3xl md:col-span-5 md:!text-4xl">{r.title}</h2>
                <p className="md:col-span-4">{r.body}</p>
              </li>))}
          </ol>
          <p className="mt-16 max-w-xl text-base text-[#718078]">The roadmap describes intentions. Features marked "coming soon" elsewhere on this site are not available yet.</p>
        </div>
      </section>

      <section className="bg-white py-20 md:py-28" aria-labelledby="guide-title">
        <div className="container-wide">
          <h2 id="guide-title" className="max-w-3xl">Service <em>guide</em>: how we handle each one.</h2>
          <div className="mt-16 space-y-24 md:mt-24 md:space-y-32">
            {guides.map((g, i) => (
              <article key={g.id} id={g.id} className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-2 lg:gap-20">
                <div className={i % 2 ? 'lg:order-last' : ''}><ImageSlot id={g.photo} Icon={g.Icon} /></div>
                <div>
                  <h3 className="text-4xl md:text-5xl">{g.title}</h3>
                  <p className="lead mt-4">{g.intro}</p>
                  <ol className="mt-6 list-none space-y-3">{g.steps.map((s, k) => <li key={s} className="flex gap-4"><span className="numeral !text-xl">{k + 1}</span><span>{s}</span></li>)}</ol>
                  <p className="mt-6"><span className="font-medium text-[#172C3B]">What we need from you: </span>{g.need}</p>
                  <Button className="mt-8" onClick={() => openEnquiry({ service: g.service })}>Make a request</Button>
                </div>
              </article>))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
