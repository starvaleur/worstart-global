import { useState, type FormEvent } from 'react';
import { Link, useLocation } from 'wouter';
import { Layout } from '@/components/site/layout';
import { Button, ErrorState } from '@/components/site/ds';
import { supabase, authConfigured } from '@/lib/supabase';

export function AuthNotice() {
  return <div role="status" className="mb-6 rounded-lg border border-[hsl(var(--border))] bg-white p-4 text-base">Customer sign-in is not connected on this site yet, so accounts cannot be created or used. You can still preview the <Link href="/dashboard" className="underline">dashboard layout with sample data</Link>.</div>;
}

export default function Login() {
  const [, nav] = useLocation();
  const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!supabase) return;
    const f = new FormData(e.currentTarget); const email = String(f.get('email') ?? '').trim(); const password = String(f.get('password') ?? '');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 8) { setErr('Enter a valid email and a password of at least 8 characters.'); return; }
    setBusy(true); setErr('');
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) setErr(error.message); else nav('/dashboard');
  }
  return (
    <Layout title="Log in | WORSTART GLOBAL"><div className="page-shell container-wide max-w-md">
      <h1 className="font-display">Log in</h1>
      <p className="mt-3">Access your requests and quotes.</p>
      <div className="mt-8">
        {!authConfigured && <AuthNotice />}
        {err && <div className="mb-5"><ErrorState title="Could not log in" body={err} /></div>}
        <form onSubmit={onSubmit} noValidate className="card-ds space-y-5 p-6">
          <label className="block"><span className="field-label">Email</span><input name="email" type="email" autoComplete="email" className="field-input" disabled={!authConfigured} /></label>
          <label className="block"><span className="field-label">Password</span><input name="password" type="password" autoComplete="current-password" className="field-input" disabled={!authConfigured} /></label>
          <Button type="submit" className="w-full justify-center" icon={false} disabled={!authConfigured || busy} data-testid="button-login">{busy ? 'Logging in…' : 'Log in'}</Button>
        </form>
        <p className="mt-6">New here? <Link href="/register" className="font-semibold text-[hsl(var(--foreground))] underline">Create an account</Link></p>
      </div>
    </div></Layout>
  );
}
