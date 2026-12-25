"use client";

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FormEvent, useEffect, useState } from 'react';
import { supabase } from '../../src/lib/supabase';

type DeliveryProfile = { firstName: string; lastName: string; phone: string; address: string; apartment: string; city: string; region: string; postalCode: string; country: string; };
const emptyProfile: DeliveryProfile = { firstName: '', lastName: '', phone: '', address: '', apartment: '', city: '', region: '', postalCode: '', country: '' };

export default function AccountPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [mode, setMode] = useState<'sign-in' | 'create'>('sign-in');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [profile, setProfile] = useState<DeliveryProfile>(emptyProfile);
  const [profileMessage, setProfileMessage] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);
  const [authReady, setAuthReady] = useState(false);
  useEffect(() => { void supabase.auth.getUser().then(({ data }) => { const user = data.user; setUserEmail(user?.email ?? null); if (user) setProfile({ ...emptyProfile, ...user.user_metadata }); setAuthReady(true); }); }, []);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setMessage('');
    try {
      const result = mode === 'sign-in' ? await supabase.auth.signInWithPassword({ email, password }) : await supabase.auth.signUp({ email, password });
      if (result.error) throw result.error;
      if (mode === 'create' && !result.data.session) setMessage('Check your inbox to confirm your email address.');
      else { setUserEmail(result.data.user?.email ?? email); if (result.data.user) setProfile({ ...emptyProfile, ...result.data.user.user_metadata }); }
    } catch (error) { setMessage(error instanceof Error ? error.message : 'We could not complete that request. Please try again.'); }
    finally { setBusy(false); }
  }
  async function signOut() { await supabase.auth.signOut(); setUserEmail(null); }
  async function saveDeliveryProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setSavingProfile(true); setProfileMessage('');
    const { data } = await supabase.auth.getUser();
    const { error } = await supabase.auth.updateUser({ data: { ...(data.user?.user_metadata ?? {}), ...profile } });
    setSavingProfile(false);
    setProfileMessage(error ? error.message : 'Delivery details saved to your account.');
  }
  async function signInWithProvider(provider: 'google' | 'facebook') {
    setBusy(true); setMessage('');
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: { redirectTo: `${window.location.origin}/account` },
      });
      if (error) throw error;
    } catch (error) {
      setMessage(error instanceof Error ? error.message : `We could not connect to ${provider}. Please try again.`);
      setBusy(false);
    }
  }
  return <main className="account-page account-page-editorial"><section className="account-editorial-visual"><img src="/account-editorial.jpg" alt="Perfume bottle, flowers and classical sculpture in a warm sunset setting"/><div className="account-editorial-copy"><span>MORE THAN FRAGRANCE</span><h2>Welcome to<br/>your world<br/>of scent.</h2><i/><p>EXCLUSIVE FRAGRANCES<br/>FOR A MORE EXTRAORDINARY YOU.</p></div><small>SCENTS CREATE STORIES <b>V</b> MEMBERS BELONG HERE</small></section><section className="account-editorial-form"><div className="account-card"><p className="eyebrow">YOUR ESSENCEZA</p><h1>{userEmail ? 'Your account' : mode === 'sign-in' ? 'Welcome' : 'Create account'}</h1><p className="account-form-kicker">{userEmail ? 'YOUR FRAGRANCE JOURNEY' : mode === 'sign-in' ? 'SIGN IN TO YOUR ACCOUNT' : 'JOIN OUR SCENT COMMUNITY'}</p>{userEmail ? <><p>You’re signed in as <strong>{userEmail}</strong></p><h2 className="account-profile-title">Saved delivery details</h2><p className="account-profile-help">Save your address once and we’ll prefill it at checkout.</p><form className="account-profile-form" onSubmit={saveDeliveryProfile}><div className="account-profile-grid"><label>First name<input autoComplete="given-name" value={profile.firstName} onChange={e=>setProfile({...profile,firstName:e.target.value})}/></label><label>Last name<input autoComplete="family-name" value={profile.lastName} onChange={e=>setProfile({...profile,lastName:e.target.value})}/></label><label>Phone<input type="tel" autoComplete="tel" value={profile.phone} onChange={e=>setProfile({...profile,phone:e.target.value})}/></label><label>Country<input autoComplete="country-name" value={profile.country} onChange={e=>setProfile({...profile,country:e.target.value})}/></label><label className="profile-full">Address<input autoComplete="street-address" value={profile.address} onChange={e=>setProfile({...profile,address:e.target.value})}/></label><label className="profile-full">Apartment / suite<input autoComplete="address-line2" value={profile.apartment} onChange={e=>setProfile({...profile,apartment:e.target.value})}/></label><label>City<input autoComplete="address-level2" value={profile.city} onChange={e=>setProfile({...profile,city:e.target.value})}/></label><label>State / region<input autoComplete="address-level1" value={profile.region} onChange={e=>setProfile({...profile,region:e.target.value})}/></label><label>Postal code<input autoComplete="postal-code" value={profile.postalCode} onChange={e=>setProfile({...profile,postalCode:e.target.value})}/></label></div><button className="button button-dark account-submit" type="submit" disabled={savingProfile}>{savingProfile?'Saving…':'Save delivery details'} <span>→</span></button></form>{profileMessage&&<p className="account-message" role="status">{profileMessage}</p>}<Link href="/products" className="button button-dark">Explore fragrances <span>→</span></Link><button className="account-switch" onClick={signOut}>Sign out</button></> : <><form className="account-form" onSubmit={submit}><label>Email address<input type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} /></label><label>Password<input type="password" autoComplete={mode === 'sign-in' ? 'current-password' : 'new-password'} minLength={6} required value={password} onChange={(event) => setPassword(event.target.value)} /></label><button className="button button-dark account-submit" type="submit" disabled={busy}>{busy ? 'Please wait…' : mode === 'sign-in' ? 'Sign in' : 'Create account'} <span>→</span></button></form><div className="account-social-divider"><span>OR CONTINUE WITH</span></div><div className="account-social-buttons"><button type="button" disabled={busy} onClick={() => void signInWithProvider('google')}><svg className="account-google-mark" viewBox="0 0 48 48" aria-hidden="true"><path fill="#4285F4" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.6c3.9-3.6 6.1-8.9 6.1-15Z"/><path fill="#34A853" d="M24 44c5.5 0 10.1-1.8 13.5-4.9l-6.6-5.1c-1.8 1.2-4.1 2-6.9 2-5.3 0-9.8-3.6-11.4-8.4H5.8v5.3A20 20 0 0 0 24 44Z"/><path fill="#FBBC05" d="M12.6 27.6a12 12 0 0 1 0-7.2v-5.3H5.8a20 20 0 0 0 0 17.8l6.8-5.3Z"/><path fill="#EA4335" d="M24 12c3 0 5.7 1 7.8 3l5.8-5.8A19.4 19.4 0 0 0 24 4 20 20 0 0 0 5.8 15.1l6.8 5.3C14.2 15.6 18.7 12 24 12Z"/></svg>Google</button><button type="button" disabled={busy} onClick={() => void signInWithProvider('facebook')}><svg className="account-facebook-mark" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 21v-8.2h2.8l.4-3.2h-3.2v-2c0-.9.3-1.6 1.6-1.6h1.7V3.2c-.3 0-1.3-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V21h3.4Z"/></svg>Facebook</button></div>{message && <p className={message.toLowerCase().includes('confirm') ? 'account-message' : 'account-error'} role="status">{message}</p>}<button className="account-switch" onClick={() => { setMode(mode === 'sign-in' ? 'create' : 'sign-in'); setMessage(''); }}>{mode === 'sign-in' ? 'New to Essenceza? Create an account' : 'Already have an account? Sign in'} <span>→</span></button></>}<p className="account-community">A CURATED COMMUNITY<br/>OF SCENT LOVERS</p><p className="account-benefits">EXCLUSIVE ACCESS&nbsp;&nbsp; | &nbsp;&nbsp;EARLY RELEASES&nbsp;&nbsp; | &nbsp;&nbsp;MEMBER REWARDS</p></div></section></main>;
}
