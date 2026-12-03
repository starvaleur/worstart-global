import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { Layout } from '@/components/site/layout';
import { Button } from '@/components/site/ds';
import { company } from '@/lib/company';
import { openEnquiry } from '@/lib/config';

export default function Contact() {
  return (
    <Layout title="Contact | WORSTART GLOBAL"><div className="page-shell container-wide">
      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <h1 className="font-display">Contact us</h1>
          <p className="mt-5 max-w-lg text-lg">Tell us what you need to move, import or export. We reply by email. No quote is generated automatically.</p>
          <Button className="mt-8" onClick={() => openEnquiry()} data-testid="button-contact-quote">Get a Quote</Button>
        </div>
        <address className="card-ds space-y-6 p-8 not-italic">
          <p className="text-xl font-bold text-[hsl(var(--foreground))]">{company.name}</p>
          <p className="flex gap-3"><MapPin className="mt-1 h-5 w-5 shrink-0 text-[hsl(var(--foreground))]" /><span>{company.addressLines.map((l) => <span key={l} className="block">{l}</span>)}</span></p>
          <p className="flex gap-3"><Mail className="mt-1 h-5 w-5 shrink-0 text-[hsl(var(--foreground))]" /><a href={`mailto:${company.email}`} className="underline">{company.email}</a></p>
          <p className="flex gap-3"><Phone className="mt-1 h-5 w-5 shrink-0 text-[hsl(var(--foreground))]" /><a href={company.phoneHref} className="underline">{company.phone}</a></p>
        </address>
      </div>
      <p className="mt-10 inline-flex items-center gap-2 text-base"><ArrowUpRight className="h-4 w-4" />Looking to buy products? See the <a href="/store" className="underline">store directory</a>.</p>
    </div></Layout>
  );
}
