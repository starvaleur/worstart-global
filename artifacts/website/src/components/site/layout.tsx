import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, useLocation } from 'wouter';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { company } from '@/lib/company';
import { openEnquiry, ENQUIRY_EVENT, type EnquiryPreset } from '@/lib/config';
import { EnquiryModal } from '@/components/site/enquiry';
import { useSession } from '@/lib/auth';
import { supabase } from '@/lib/supabase';

export function BrandMark({ className = '' }: { className?: string }) {
  return <span className={`brand-wordmark ${className}`} data-testid="brand-mark">Worstart <em>Global</em></span>;
}

/** Set to true to show "Dashboard" only to signed-in users. Currently it is the first, always-visible link. */
const SHOW_DASHBOARD_ONLY_WHEN_SIGNED_IN = false;

const mainNav: [string, string][] = [['Dashboard', '/dashboard'], ['Services', '/services'], ['Stores', '/store'], ['Ecosystem', '/ecosystem'], ['Network', '/network'], ['How it works', '/how-it-works'], ['About', '/about'], ['Contact', '/contact']];
const more: [string, string][] = [['Import & Export', '/services#import-export'], ['Visa & Appointments', '/visa']];
const footerLinks: [string, string][] = [['Dashboard', '/dashboard'], ['Services', '/services'], ['Import & Export', '/services#import-export'], ['Track a shipment', '/services#tracking'], ['Stores', '/store'], ['Visa & Appointments', '/visa'], ['Ecosystem', '/ecosystem'], ['Network', '/network'], ['How it works', '/how-it-works'], ['About', '/about'], ['Contact', '/contact']];

/**
 * dark: the page opens with a dark hero, so the header is light-on-dark until scrolled.
 * hideBrand: hide the header wordmark while the hero shows its own centred logo.
 */
export function Layout({ children, title, dark = false, hideBrand = false }: { children: ReactNode; title?: string; dark?: boolean; hideBrand?: boolean }) {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(!dark);
  const [enquiry, setEnquiry] = useState<EnquiryPreset | null>(null);
  const [loc] = useLocation();
  const btn = useRef<HTMLButtonElement>(null);
  const first = useRef<HTMLAnchorElement>(null);
  const { session } = useSession();
  const nav = mainNav.filter(([l]) => !(SHOW_DASHBOARD_ONLY_WHEN_SIGNED_IN && l === 'Dashboard' && !session));
  const signOut = () => { void supabase?.auth.signOut(); };

  useEffect(() => {
    document.title = title ?? 'WORSTART GLOBAL | International Logistics, Import & Export';
    const d = 'WORSTART GLOBAL connects businesses and individuals to international import and export, freight, vehicles, fulfillment, customs support and visa assistance.';
    const set = (sel: string, attr: string, key: string, val: string) => { let el = document.querySelector(sel); if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el); } el.setAttribute('content', val); };
    set('meta[name="description"]', 'name', 'description', d);
    set('meta[property="og:title"]', 'property', 'og:title', document.title);
    set('meta[property="og:description"]', 'property', 'og:description', d);
  }, [title]);

  useEffect(() => {
    const on = (e: Event) => setEnquiry((e as CustomEvent<EnquiryPreset>).detail ?? {});
    window.addEventListener(ENQUIRY_EVENT, on);
    return () => window.removeEventListener(ENQUIRY_EVENT, on);
  }, []);

  useEffect(() => {
    if (!dark) { setSolid(true); return; }
    const on = () => setSolid(window.scrollY > 40); on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, [dark]);

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('.reveal-on-scroll'));
    if (!els.length) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('is-visible')); return; }
    const io = new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('is-visible'); io.unobserve(x.target); } }), { threshold: 0.12 });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [loc]);

  useEffect(() => {
    setOpen(false);
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) { window.scrollTo(0, 0); return; }
    let tries = 0;
    const t = window.setInterval(() => { const el = document.getElementById(id); if (el) { el.scrollIntoView(); window.clearInterval(t); } else if (++tries > 20) window.clearInterval(t); }, 60);
    return () => window.clearInterval(t);
  }, [loc]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow; document.body.style.overflow = 'hidden';
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); btn.current?.focus(); } };
    document.addEventListener('keydown', k); const f = requestAnimationFrame(() => first.current?.focus());
    return () => { document.body.style.overflow = prev; document.removeEventListener('keydown', k); cancelAnimationFrame(f); };
  }, [open]);

  const brandHidden = hideBrand && !solid && !open;
  return (
    <div className="site-shell">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-full focus:bg-[#172C3B] focus:px-4 focus:py-2 focus:text-[#F2F0E9]">Skip to content</a>
      <header className={`site-header ${solid ? 'header-solid' : ''} ${dark ? 'header-on-dark' : ''}`}>
        <div className="container-wide header-bar flex items-center justify-between">
          <a href="/" aria-label="WORSTART GLOBAL home" data-testid="link-home" className={`transition-opacity duration-300 ${brandHidden ? 'pointer-events-none opacity-0' : ''} ${open ? 'relative z-50 text-[#F2F0E9]' : ''}`}><BrandMark /></a>
          <nav className="hidden items-center gap-6 xl:flex 2xl:gap-8" aria-label="Primary navigation">
            {nav.map(([l, h]) => <Link key={l} href={h} className="nav-link" aria-current={loc === h || (h !== '/' && loc.startsWith(h + '/')) ? 'page' : undefined}>{l}</Link>)}
            {session ? <button type="button" className="nav-signin" onClick={signOut}>Sign out</button> : (
              <span className="flex items-center gap-3">
                <Link href="/login" className="nav-signin" data-testid="link-login">Sign in</Link>
                <Link href="/register" className="nav-signup" data-testid="link-register">Sign up</Link>
              </span>)}
          </nav>
          <button ref={btn} type="button" className="menu-toggle relative z-50 inline-flex xl:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? 'Close menu' : 'Open menu'} data-testid="button-mobile-menu">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>
      <div className={`mobile-panel on-navy ${open ? 'mobile-panel-open' : ''}`} aria-hidden={!open}>
        <nav id="mobile-navigation" aria-label="Mobile navigation" className="flex flex-1 flex-col overflow-y-auto pb-6">
          {nav.map(([l, h], i) => <a key={l} ref={i === 0 ? first : undefined} href={h} onClick={() => setOpen(false)} className="mobile-nav-link" tabIndex={open ? 0 : -1}>{l}</a>)}
          <div className="mt-5 space-y-2">{more.map(([l, h]) => <a key={l} href={h} onClick={() => setOpen(false)} className="mobile-nav-sub block" tabIndex={open ? 0 : -1}>{l}</a>)}</div>
          <div className="mt-auto flex flex-col gap-3 pt-8">
            <button type="button" className="button-secondary" tabIndex={open ? 0 : -1} onClick={() => { setOpen(false); openEnquiry(); }} data-testid="mobile-link-contact">Get a Quote <ArrowUpRight className="h-4 w-4" /></button>
            {session ? <button type="button" className="button-primary" tabIndex={open ? 0 : -1} onClick={() => { setOpen(false); signOut(); }}>Sign out</button> : (
              <div className="grid grid-cols-2 gap-3"><a href="/login" className="button-secondary" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>Sign in</a><a href="/register" className="button-primary" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>Sign up</a></div>)}
          </div>
        </nav>
      </div>

      <main id="main">{children}</main>
      {enquiry && <EnquiryModal preset={enquiry} onClose={() => setEnquiry(null)} />}

      <footer className="bg-[#F2F0E9] pb-12 pt-20 text-center">
        <div className="container-wide">
          <BrandMark className="!text-3xl" />
          <address className="mt-8 space-y-1 not-italic">
            <p className="font-medium text-[#172C3B]">{company.name}</p>
            {company.addressLines.map((l) => <p key={l}>{l}</p>)}
            <p className="pt-2"><a href={`mailto:${company.email}`} className="footer-link">{company.email}</a> <span aria-hidden className="mx-2 text-[#8A918D]">·</span> <a href={company.phoneHref} className="footer-link">{company.phone}</a></p>
          </address>
          <ul className="mx-auto mt-10 flex max-w-2xl flex-wrap justify-center gap-x-8 gap-y-3">{footerLinks.map(([l, h]) => <li key={l}><a href={h} className="footer-link">{l}</a></li>)}</ul>
          <p className="mx-auto mt-12 max-w-2xl text-sm text-[#8A918D]">© {new Date().getFullYear()} {company.name}. All rights reserved. We are not a government authority or a bank, and we do not guarantee visa approval or customs outcomes.</p>
        </div>
      </footer>
    </div>
  );
}
