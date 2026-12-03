import { Layout } from '@/components/site/layout';
import { Badge, Button } from '@/components/site/ds';
import { openEnquiry } from '@/lib/config';

export default function Ecosystem() {
  return (
    <Layout title="The WORSTART Ecosystem | WORSTART GLOBAL">
      <section className="bg-[#F2F0E9] pb-20 pt-36 md:pb-28 md:pt-44" aria-labelledby="eco-title">
        <div className="container-wide">
          <p className="eyebrow">Ecosystem</p>
          <h1 id="eco-title" className="mt-4 max-w-4xl">The WORSTART <em>Ecosystem</em></h1>
          <p className="lead mt-8 max-w-2xl">WORSTART is building a suite of connected platforms around international trade: moving goods, paying for them, selling them and travelling with them. The three projects below are in preparation. None of them is live yet.</p>
        </div>
      </section>

      {/* 1 · Bank Online — navy, text-led */}
      <section className="on-navy bg-[#172C3B] py-24 md:py-36" aria-labelledby="bank-title">
        <div className="container-wide grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-2"><span className="numeral !text-4xl">01</span></div>
          <div className="lg:col-span-6">
            <Badge tone="warn">Coming soon</Badge>
            <h2 id="bank-title" className="mt-5">Bank <em>Online</em></h2>
            <p className="lead mt-6">Future fintech solutions for secure international payments: paying suppliers abroad and receiving payment from customers, with clear records.</p>
            <p className="mt-5 text-base">Bank Online is not a bank and offers no financial services today. Any regulated service would launch only with the required licences or licensed partners.</p>
            <Button variant="secondary" className="mt-8" icon={false} onClick={() => openEnquiry({ service: 'Bank Online (interest)' })}>Register interest</Button>
          </div>
        </div>
      </section>

      {/* 2 · DZ Seller — ivory, two columns with a short capability list */}
      <section className="bg-[#F2F0E9] py-24 md:py-36" aria-labelledby="seller-title">
        <div className="container-wide grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7 lg:col-start-1">
            <span className="numeral !text-4xl">02</span>
            <h2 id="seller-title" className="mt-4">DZ <em>Seller</em></h2>
            <p className="lead mt-6 max-w-xl">A future e-commerce platform that lets merchants build and run their own online stores, with the shipping route handled by WORSTART.</p>
            <div className="mt-8 flex flex-wrap items-center gap-5"><Badge tone="warn">Coming soon</Badge><Button onClick={() => openEnquiry({ service: 'E-commerce / DZ Seller' })}>Register interest</Button></div>
          </div>
          <ul className="space-y-5 lg:col-span-5 lg:pt-14">
            {['Storefront and product management', 'Orders and customer management', 'Fulfillment and shipping through WORSTART', 'Payment options for your market'].map((t) => <li key={t} className="flex gap-4"><span aria-hidden className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B58A62]" /><span className="text-lg">{t}</span></li>)}
          </ul>
        </div>
      </section>

      {/* 3 · Car Leasing & Booking — white, offset composition */}
      <section className="bg-white py-24 md:py-36" aria-labelledby="car-title">
        <div className="container-wide grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 lg:col-start-6">
            <span className="numeral !text-4xl">03</span>
            <h2 id="car-title" className="mt-4">Car leasing <em>&amp; booking</em></h2>
            <p className="lead mt-6">Future mobility and vehicle booking solutions: reserve a vehicle, or lease one, with the paperwork handled for you.</p>
            <p className="mt-5 text-base">No vehicles are listed and no availability is implied. Today, vehicles are handled by request.</p>
            <div className="mt-8 flex flex-wrap items-center gap-5"><Badge tone="warn">Coming soon</Badge><Button onClick={() => openEnquiry({ service: 'Vehicle leasing / booking' })}>Register interest</Button></div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
