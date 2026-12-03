import { Layout } from '@/components/site/layout';
import { Button } from '@/components/site/ds';
import { openEnquiry } from '@/lib/config';

const markets: { name: string; role: string; body: string }[] = [
  { name: 'Algeria', role: 'Home market: import destination and export origin', body: 'Where most of our customers are based. Goods, vehicles and equipment arrive here, and local products leave from here.' },
  { name: 'China', role: 'Source for imports', body: 'A principal source for manufactured goods, equipment and machinery that our customers import.' },
  { name: 'European Union', role: 'Source for imports and export destination', body: 'Vehicles, parts and industrial goods come in from European suppliers, and goods can be sent there.' },
  { name: 'USA', role: 'Source for imports and export destination', body: 'A source for vehicles and parts, and a destination for exports. WORSTART GLOBAL LLC is a U.S. company based in New Mexico.' },
  { name: 'UAE', role: 'Logistics hub', body: 'A transit and consolidation point on routes between Asia, Africa and Europe, where cargo can be handled between legs.' },
  { name: 'Türkiye', role: 'Source for imports and regional logistics hub', body: 'A source for goods and a connection point between European and Mediterranean routes.' },
];

export default function Network() {
  return (
    <Layout title="Global Network & Active Markets | WORSTART GLOBAL">
      <section className="bg-[#F2F0E9] pb-24 pt-36 md:pb-36 md:pt-44" aria-labelledby="net-title">
        <div className="container-wide">
          <p className="eyebrow">Network</p>
          <h1 id="net-title" className="mt-4 max-w-4xl">Global Network &amp; <em>Active Markets</em></h1>
          <p className="lead mt-8 max-w-2xl">Six markets shape our routes. Each plays a different part: a place goods come from, a place they go to, or a hub in between.</p>
          <ul className="mt-20 space-y-14 md:space-y-20">
            {markets.map((m, i) => (
              <li key={m.name} className={`reveal-on-scroll grid gap-3 md:grid-cols-12 md:gap-10 ${i % 2 ? 'md:pl-[8%]' : ''}`}>
                <h2 className="!text-4xl md:col-span-4 md:!text-5xl">{m.name}</h2>
                <p className="font-display text-xl italic text-[#172C3B] md:col-span-4 md:text-2xl">{m.role}</p>
                <p className="md:col-span-4">{m.body}</p>
              </li>))}
          </ul>
          <p className="mt-20 max-w-xl text-base text-[#718078]">Roles describe the routes we coordinate; they do not mean we have offices or staff in these places. Routes, timing and availability are confirmed for each shipment.</p>
          <Button className="mt-8" onClick={() => openEnquiry()}>Plan a route with us</Button>
        </div>
      </section>
    </Layout>
  );
}
