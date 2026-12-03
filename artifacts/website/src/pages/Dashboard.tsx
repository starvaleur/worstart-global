import { useEffect, useState } from 'react';
import { Link, Redirect } from 'wouter';
import { CalendarDays, CreditCard, FileText, LayoutDashboard, Package, Plane, ShoppingBag, UserRound, X } from 'lucide-react';
import { Layout } from '@/components/site/layout';
import { Badge, Button, DataTable, EmptyState, ErrorState, LoadingState } from '@/components/site/ds';
import { supabase, authConfigured } from '@/lib/supabase';
import { useSession } from '@/lib/auth';
import { openEnquiry } from '@/lib/config';

type Status = 'New' | 'In Review' | 'Quoted' | 'Confirmed';
type ServiceType = 'Freight' | 'Import / Export' | 'Vehicle' | string;
interface Req { id: string; type: ServiceType; service: string; route: string; submitted: string; status: Status }

const AREAS = [
  { slug: '', label: 'Overview', Icon: LayoutDashboard },
  { slug: 'shipments', label: 'Shipments', Icon: Package },
  { slug: 'orders', label: 'Orders', Icon: ShoppingBag },
  { slug: 'payments', label: 'Payments', Icon: CreditCard },
  { slug: 'documents', label: 'Documents', Icon: FileText },
  { slug: 'appointments', label: 'Appointments', Icon: CalendarDays },
  { slug: 'visa', label: 'Visa', Icon: Plane },
  { slug: 'profile', label: 'Profile', Icon: UserRound },
] as const;

const statusOf = (s: string | null): Status => ({ new: 'New', in_review: 'In Review', quoted: 'Quoted', confirmed: 'Confirmed' } as Record<string, Status>)[(s ?? 'new').toLowerCase()] ?? 'New';
const typeOf = (service: string): ServiceType => /vehicle|car/i.test(service) ? 'Vehicle' : /import|export/i.test(service) ? 'Import / Export' : /cargo|freight/i.test(service) ? 'Freight' : service;
const tone = (s: Status) => (s === 'Confirmed' ? 'ok' : s === 'Quoted' ? 'accent' : s === 'In Review' ? 'warn' : 'neutral') as 'ok' | 'accent' | 'warn' | 'neutral';

/** SAMPLE DATA ONLY: shown while sign-in is not connected. These are not real requests. */
const sample: Req[] = [
  { id: 'SAMPLE-1001', type: 'Freight', service: 'Commercial cargo', route: 'China → Algeria', submitted: '2026-11-02', status: 'Confirmed' },
  { id: 'SAMPLE-1002', type: 'Vehicle', service: 'Import a car', route: 'Europe → Algeria', submitted: '2026-11-09', status: 'Quoted' },
  { id: 'SAMPLE-1003', type: 'Import / Export', service: 'Import goods', route: 'Türkiye → Algeria', submitted: '2026-11-15', status: 'In Review' },
  { id: 'SAMPLE-1004', type: 'Freight', service: 'Export goods', route: 'Algeria → UAE', submitted: '2026-11-21', status: 'New' },
];
const order: Status[] = ['New', 'In Review', 'Quoted', 'Confirmed'];

const AREA_COPY: Record<string, { title: string; body: string }> = {
  shipments: { title: 'Shipments', body: 'Shipment status, milestones and estimated arrival will appear here once shipment tracking is connected to a carrier or our operations system.' },
  orders: { title: 'Orders', body: 'Orders from the WORSTART General Store are managed in the Shopify store. Orders placed through future WORSTART platforms will appear here.' },
  payments: { title: 'Payments', body: 'Invoices and payment history will appear here. Logistics services are quoted by our team and invoiced after you accept a proposal.' },
  documents: { title: 'Documents', body: 'Shipping and customs documents shared with you will be listed here, ready to view and download.' },
  appointments: { title: 'Appointments', body: 'Your appointment-assistance requests and their status will appear here. Availability is always confirmed by our team.' },
  visa: { title: 'Visa', body: 'Your visa-assistance requests and checklists will appear here. We provide assistance only and do not guarantee approval.' },
};

function RequestDialog({ r, onClose }: { r: Req; onClose: () => void }) {
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose(); document.addEventListener('keydown', k); return () => document.removeEventListener('keydown', k); }, [onClose]);
  const rows: [string, string][] = [['Reference', r.id], ['Service type', r.type], ['Service', r.service], ['Route', r.route], ['Submitted', r.submitted], ['Status', r.status]];
  return (
    <div className="fixed inset-0 z-50 flex bg-[#172C3B]/70 p-4 backdrop-blur-sm" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-labelledby="req-title" className="modal-in card-ds relative m-auto w-full max-w-lg p-8">
        <button type="button" className="icon-button absolute right-3 top-3" onClick={onClose} aria-label="Close"><X className="h-5 w-5" /></button>
        <h2 id="req-title" className="!text-3xl">Request {r.id}</h2>
        <dl className="mt-6 space-y-3">{rows.map(([k, v]) => <div key={k} className="flex justify-between gap-6"><dt className="text-[#718078]">{k}</dt><dd className="text-right font-medium text-[#172C3B]">{v}</dd></div>)}</dl>
        <p className="mt-6 text-base">Messages and quotes for this request will appear here when request tracking is connected. Questions meanwhile? Reply to our email or use <Link href="/contact" className="underline">Contact</Link>.</p>
      </div>
    </div>
  );
}

function RequestsTable({ data, onView }: { data: Req[]; onView: (r: Req) => void }) {
  return (
    <DataTable<Req>
      columns={[
        { key: 'id', label: 'Reference ID', render: (r) => <span className="font-medium text-[#172C3B]">{r.id}</span> },
        { key: 'type', label: 'Service type', render: (r) => r.type },
        { key: 'submitted', label: 'Date submitted', render: (r) => r.submitted },
        { key: 'status', label: 'Status', render: (r) => <Badge tone={tone(r.status)}>{r.status}</Badge> },
        { key: 'action', label: 'Action', render: (r) => <button type="button" className="service-detail-toggle font-medium text-[#172C3B]" onClick={() => onView(r)} data-testid={`view-${r.id}`}>View</button> },
      ]}
      rows={data}
      empty={<EmptyState title="No requests yet" body="Requests you send through the site appear here once request tracking is connected to your account." action={<Button onClick={() => openEnquiry()}>Get a quote</Button>} />}
    />
  );
}

export default function Dashboard({ area = '' }: { area?: string }) {
  const { session, loading } = useSession();
  const [rows, setRows] = useState<Req[] | null>(null);
  const [error, setError] = useState('');
  const [view, setView] = useState<Req | null>(null);

  useEffect(() => {
    if (!supabase || !session) return;
    let alive = true;
    supabase.from('enquiries').select('id, service, origin, destination, status, created_at').order('created_at', { ascending: false }).limit(100)
      .then(({ data, error: e }) => {
        if (!alive) return;
        if (e) { setError('We could not load your requests. The request database may not be set up yet.'); return; }
        setRows((data ?? []).map((r) => ({ id: String(r.id).slice(0, 8).toUpperCase(), type: typeOf(r.service), service: r.service, route: [r.origin, r.destination].filter(Boolean).join(' → ') || '—', submitted: String(r.created_at).slice(0, 10), status: statusOf(r.status) })));
      });
    return () => { alive = false; };
  }, [session]);

  if (authConfigured && loading) return <Layout title="Dashboard | WORSTART GLOBAL"><div className="page-shell container-wide"><LoadingState label="Checking your session…" /></div></Layout>;
  if (authConfigured && !session) return <Redirect to="/login" />;

  const preview = !authConfigured;
  const data = preview ? sample : rows;
  const counts = order.map((s) => ({ s, n: (data ?? []).filter((r) => r.status === s).length }));
  const meta = (session?.user.user_metadata ?? {}) as { full_name?: string };
  const name = preview ? 'Sample Customer' : meta.full_name || session?.user.email || 'there';
  const current = AREAS.find((a) => a.slug === area) ?? AREAS[0];

  return (
    <Layout title="Dashboard | WORSTART GLOBAL">
      <div className="page-shell container-wide !pt-28">
        <div className="grid gap-8 lg:grid-cols-[15rem_1fr] lg:gap-14">
          {/* Sidebar on desktop, scrolling tabs on mobile */}
          <nav aria-label="Dashboard sections" className="-mx-5 flex gap-1 overflow-x-auto px-5 pb-2 lg:sticky lg:top-24 lg:mx-0 lg:flex-col lg:self-start lg:overflow-visible lg:px-0">
            {AREAS.map(({ slug, label, Icon }) => {
              const on = slug === current.slug;
              return (
                <Link key={label} href={slug ? `/dashboard/${slug}` : '/dashboard'} aria-current={on ? 'page' : undefined} data-testid={`dash-${slug || 'overview'}`}
                  className={`flex shrink-0 items-center gap-3 whitespace-nowrap rounded-full px-4 py-2.5 text-base transition-colors lg:rounded-lg ${on ? 'bg-[#172C3B] text-[#F2F0E9]' : 'text-[#3D4A5C] hover:bg-[#172C3B]/10'}`}>
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.5} />{label}
                </Link>);
            })}
          </nav>

          <div className="min-w-0">
            {preview && <div role="status" className="mb-8 rounded-xl bg-white p-4 text-base shadow-[var(--shadow-soft)]"><Badge tone="warn">Sample data</Badge> <span className="ml-2">Sign-in is not connected yet. What you see is a preview with example data, not real requests.</span></div>}

            {current.slug === '' && (
              <>
                <div className="flex flex-wrap items-end justify-between gap-5">
                  <div><p className="eyebrow">Welcome back</p><h1 className="!text-4xl md:!text-5xl">{name}</h1><p className="mt-3 max-w-lg">Here is where your requests and quotes stand.</p></div>
                  <Button onClick={() => openEnquiry()} data-testid="button-new-request">New request</Button>
                </div>
                <ul className="mt-10 grid grid-cols-2 gap-4 xl:grid-cols-4" aria-label="Requests by status">
                  {counts.map(({ s, n }) => <li key={s} className="card-ds p-5"><p className="text-base text-[#718078]">{s}</p><p className="mt-1 font-display text-5xl text-[#172C3B]">{data ? n : '–'}</p></li>)}
                </ul>
                <h2 className="mt-14 !text-3xl">My Requests</h2>
                <div className="mt-5">
                  {error ? <ErrorState title="Requests unavailable" body={error} /> : !data ? <LoadingState label="Loading your requests…" /> : <RequestsTable data={data} onView={setView} />}
                </div>
              </>
            )}

            {current.slug !== '' && current.slug !== 'profile' && (
              <>
                <h1 className="!text-4xl md:!text-5xl">{AREA_COPY[current.slug].title}</h1>
                <div className="mt-8"><EmptyState title={`No ${AREA_COPY[current.slug].title.toLowerCase()} to show yet`} body={AREA_COPY[current.slug].body} action={<Button variant="secondary" icon={false} onClick={() => openEnquiry()}>Ask our team</Button>} /></div>
              </>
            )}

            {current.slug === 'profile' && (
              <>
                <h1 className="!text-4xl md:!text-5xl">Profile</h1>
                <dl className="card-ds mt-8 max-w-xl space-y-5 p-8">
                  <div><dt className="text-[#718078]">Name</dt><dd className="font-medium text-[#172C3B]">{preview ? 'Sample Customer' : meta.full_name || '—'}</dd></div>
                  <div><dt className="text-[#718078]">Email</dt><dd className="font-medium text-[#172C3B]">{preview ? 'sample@example.com' : session?.user.email}</dd></div>
                  <p className="text-base">Editing your profile, company details and notification preferences will be available when accounts are fully connected.</p>
                  {session && <Button variant="secondary" icon={false} onClick={() => supabase?.auth.signOut()}>Sign out</Button>}
                </dl>
              </>
            )}
          </div>
        </div>
      </div>
      {view && <RequestDialog r={view} onClose={() => setView(null)} />}
    </Layout>
  );
}
