import { Layout } from '@/components/site/layout';
import { LimitsSection } from '@/components/site/sections';

export default function About() {
  return (
    <Layout title="About | WORSTART GLOBAL">
      <section className="bg-[#F2F0E9] pb-12 pt-36 md:pt-44">
        <div className="container-wide max-w-3xl">
          <p className="eyebrow">About</p>
          <h1 className="mt-4">About <em>WORSTART GLOBAL</em></h1>
          <p className="lead mt-8">WORSTART GLOBAL LLC coordinates freight, import and export, vehicles, fulfillment and customs support. See <a href="/network" className="underline">our network</a>, <a href="/how-it-works" className="underline">how we work</a> and <a href="/ecosystem" className="underline">what we are building next</a>.</p>
        </div>
      </section>
      <LimitsSection />
    </Layout>
  );
}
