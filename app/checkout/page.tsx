'use client';

import Link from 'next/link';
import { ChangeEvent, FormEvent, useEffect, useMemo, useState } from 'react';
import { CartItem, readCart } from '../../src/lib/cart';
import { supabase } from '../../src/lib/supabase';

type PaymentMethod = 'card' | 'bkash';

export default function CheckoutPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [payment, setPayment] = useState<PaymentMethod>('bkash');
  const [message, setMessage] = useState('');
  const [accountEmail, setAccountEmail] = useState('');
  const [delivery, setDelivery] = useState({ firstName: '', lastName: '', phone: '', address: '', apartment: '', city: '', region: '', postalCode: '', country: '' });
  const subtotal = useMemo(() => items.reduce((sum, item) => sum + item.price * item.quantity, 0), [items]);

  useEffect(() => {
    setItems(readCart());
    void supabase.auth.getUser().then(({ data }) => {
      const user = data.user;
      if (!user) return;
      setAccountEmail(user.email ?? '');
      setDelivery((current) => ({ ...current, ...user.user_metadata }));
    });
  }, []);

  const updateDelivery = (key: keyof typeof delivery) => (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setDelivery((current) => ({ ...current, [key]: event.target.value }));
  };

  const submitOrder = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!items.length) return;
    const form = new FormData(event.currentTarget);
    const fields = ['firstName', 'lastName', 'email', 'phone', 'address', 'apartment', 'city', 'region', 'postalCode', 'country', 'bkashNumber']
      .map((key) => `${key}: ${String(form.get(key) || '—')}`).join('\n');
    const orderLines = items.map((item) => `${item.quantity} × ${item.name} — R ${(item.price * item.quantity).toFixed(2)}`).join('\n');
    const subject = encodeURIComponent('Essenceza checkout request');
    const body = encodeURIComponent(`${fields}\n\nPayment method: ${payment === 'bkash' ? 'bKash' : 'Credit or debit card'}\n\n${orderLines}\n\nSubtotal: R ${subtotal.toFixed(2)}\nShipping: Please confirm`);
    setMessage('Your email app will open with the order details. We’ll confirm delivery and send the payment steps.');
    window.location.href = `mailto:hello@essenceza.co.za?subject=${subject}&body=${body}`;
  };

  if (!items.length) return <main className="checkout-page"><CheckoutHero/><section className="checkout-empty"><p className="eyebrow">CHECKOUT</p><h1>Your fragrance journey awaits.</h1><p>Your bag is empty. Add a fragrance to begin checkout.</p><Link className="button button-dark" href="/products">Explore fragrances <span>→</span></Link></section></main>;

  return <main className="checkout-page">
    <CheckoutHero/>
    <section className="checkout-heading"><div><p className="eyebrow">CHECKOUT</p><h1>Your fragrance<br/>journey awaits.</h1></div><p className="checkout-secure"><span>♙</span><strong>Secure checkout</strong><small>Your information is encrypted<br/>and protected.</small></p></section>
    <div className="checkout-layout">
      <form className="checkout-form" onSubmit={submitOrder}>
        <section className="checkout-step"><h2><b>1</b> Contact information</h2><div className="checkout-login-note">Already have an account? <Link href="/account">Sign in</Link></div><label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" value={accountEmail} onChange={(event) => setAccountEmail(event.target.value)} required/></label><label className="checkout-check"><input type="checkbox" name="updates"/> Send me occasional fragrance notes and offers</label></section>
        <section className="checkout-step"><h2><b>2</b> Shipping address</h2><div className="checkout-fields two"><label>First name<input name="firstName" autoComplete="given-name" value={delivery.firstName} onChange={updateDelivery('firstName')} required/></label><label>Last name<input name="lastName" autoComplete="family-name" value={delivery.lastName} onChange={updateDelivery('lastName')} required/></label></div><label>Phone number<input name="phone" type="tel" autoComplete="tel" value={delivery.phone} onChange={updateDelivery('phone')} required/></label><label>Address<input name="address" autoComplete="street-address" value={delivery.address} onChange={updateDelivery('address')} required/></label><label>Apartment, suite, etc. <small>(optional)</small><input name="apartment" autoComplete="address-line2" value={delivery.apartment} onChange={updateDelivery('apartment')}/></label><div className="checkout-fields three"><label>City<input name="city" autoComplete="address-level2" value={delivery.city} onChange={updateDelivery('city')} required/></label><label>State / region<input name="region" autoComplete="address-level1" value={delivery.region} onChange={updateDelivery('region')} required/></label><label>Postal code<input name="postalCode" autoComplete="postal-code" value={delivery.postalCode} onChange={updateDelivery('postalCode')} required/></label></div><label>Country<select name="country" autoComplete="country-name" value={delivery.country} onChange={updateDelivery('country')} required><option value="" disabled>Select country</option><option>Bangladesh</option><option>South Africa</option><option>United States</option><option>United Kingdom</option><option>Other</option></select></label></section>
        <section className="checkout-step"><h2><b>3</b> Delivery option</h2><label className="checkout-option"><input type="radio" name="delivery" defaultChecked/><span><strong>Standard delivery</strong><small>We’ll confirm timing with your order</small></span><b>Confirm by email</b></label></section>
        <section className="checkout-step"><h2><b>4</b> Payment method</h2><div className="payment-options"><button className={payment === 'card' ? 'selected' : ''} type="button" onClick={() => setPayment('card')}><span className="payment-icon">▱</span> Credit or debit card</button><button className={payment === 'bkash' ? 'selected bkash' : 'bkash'} type="button" onClick={() => setPayment('bkash')}><span className="bkash-mark">b</span> bKash</button></div>{payment === 'bkash' ? <label>bKash number for payment instructions <small>(optional)</small><input name="bkashNumber" type="tel" inputMode="tel" placeholder="01XXXXXXXXX"/></label> : <p className="checkout-payment-note">We’ll email a secure card payment link after confirming your order.</p>}</section>
        <button className="button button-dark checkout-submit" type="submit">Continue with {payment === 'bkash' ? 'bKash' : 'card'} <span>→</span></button>
        {message && <p className="checkout-status" role="status">{message}</p>}
        <p className="checkout-terms">By continuing, you agree to our <Link href="/contact">Terms of Service</Link> and <Link href="/contact">Privacy Policy</Link>.</p>
      </form>
      <aside className="checkout-summary"><div className="checkout-summary-heading"><h2>Order summary ({items.reduce((sum, item) => sum + item.quantity, 0)})</h2><Link href="/cart">Edit</Link></div><div className="checkout-summary-items">{items.map((item) => <article key={item.id}><img src={item.image_url || '/EssencezaLOGO.png'} alt={item.name}/><div><h3>{item.name}</h3><p>Eau de Parfum · 100 ml</p><span>Qty {item.quantity}</span></div><strong>{item.price ? `R ${(item.price * item.quantity).toFixed(2)}` : 'Ask us'}</strong></article>)}</div><div className="checkout-totals"><p><span>Subtotal</span><strong>R {subtotal.toFixed(2)}</strong></p><p><span>Delivery</span><strong>Confirmed by email</strong></p><p className="checkout-total"><span>Total</span><strong>R {subtotal.toFixed(2)}</strong></p></div><div className="checkout-summary-photo"><img src="/fragrance-story-strip.jpg" alt="A flower and pomegranate arranged on dark stone"/></div><div className="checkout-perks"><span>♧<small>Thoughtful<br/>delivery</small></span><span>◇<small>Carefully<br/>packed</small></span><span>✧<small>Authentic<br/>fragrance</small></span></div><div className="checkout-help"><h3>Need help?</h3><p>Our team is here for you.</p><Link href="/contact">Contact support <span>→</span></Link></div></aside>
    </div>
  </main>;
}

function CheckoutHero() {
  return <section className="checkout-hero"><img src="/home-sculpture.jpg" alt="Essenceza’s warm sculptural fragrance still life"/><div><span>A HIGHER STATE<br/>OF BEAUTY</span><span>FRAGRANCE LIVES<br/>LONGER THAN WORDS</span></div></section>;
}
