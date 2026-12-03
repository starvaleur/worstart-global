import { useState, type FormEvent } from 'react';
import { Link } from 'wouter';
import { Layout } from '@/components/site/layout';
import { Button, ErrorState } from '@/components/site/ds';
import { supabase, authConfigured } from '@/lib/supabase';
import { AuthNotice } from '@/pages/Login';

export default function Register() {
  const [err, setErr] = useState(''); const [busy, setBusy] = useState(false); const [done, setDone] = useState(false);
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!supabase) return;
    const f = new FormData(e.currentTarget); const email = String(f.get('email') ?? '').trim(); const password = String(f.get('password') ?? ''); const name = String(f.get('name') ?? '').trim();
    if (!name) { setErr('Enter your full name.'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setErr('Enter a valid email address.'); return; }
    if (password.length < 8) { setErr('Use a password of at least 8 characters.'); return; }
    setBusy(true); setErr('');
    const { error } = await supabase.auth.signUp({ email, password, options: { data: { full_name: name }, emailRedirectTo: `${window.location.origin}/dashboard` } });
    setBusy(false);
    if (error) setErr(error.message); else setDone(true);
  }
  return (
    <Layout title="Create account | WORSTART GLOBAL"><div className="page-shell container-wide max-w-md">
      <h1 className="font-display">Create an account</h1>
      <p className="mt-3">Track your requests and quotes in one place.</p>
      <div className="mt-8">
        {!authConfigured && <AuthNotice />}
        {done ? <div role="status" className="card-ds p-6"><h2 className="font-display">Check your email</h2><p className="mt-3">If email confirmation is enabled for this site, open the link we sent to finish creating your account. Then <Link href="/login" className="underline">log in</Link>.</p></div> : (
          <>
            {err && <div className="mb-5"><ErrorState title="Could not create account" body={err} /></div>}
            <form onSubmit={onSubmit} noValidate className="card-ds space-y-5 p-6">
              <label className="block"><span className="field-label">Full name</span><input name="name" autoComplete="name" className="field-input" disabled={!authConfigured} /></label>
              <label className="block"><span className="field-label">Email</span><input name="email" type="email" autoComplete="email" className="field-input" disabled={!authConfigured} /></label>
              <label className="block"><span className="field-label">Password (8+ characters)</span><input name="password" type="password" autoComplete="new-password" className="field-input" disabled={!authConfigured} /></label>
              <Button type="submit" className="w-full justify-center" icon={false} disabled={!authConfigured || busy}>{busy ? 'Creating…' : 'Create account'}</Button>
            </form>
            <p className="mt-6">Already have an account? <Link href="/login" className="font-semibold text-[hsl(var(--foreground))] underline">Log in</Link></p>
          </>)}
      </div>
    </div></Layout>
  );
}
