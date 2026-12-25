"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { readCart } from '../src/lib/cart';

export default function Navbar() {
  const [count, setCount] = useState(0);
  const [theme, setTheme] = useState<'dark'|'light'>('dark');
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const header = useRef<HTMLElement>(null);
  const navLink = (href: string) => ({ className: pathname === href || (href === '/products' && pathname.startsWith('/products')) ? 'is-current' : undefined, 'aria-current': pathname === href || (href === '/products' && pathname.startsWith('/products')) ? 'page' as const : undefined });
  useEffect(() => { setMenuOpen(false); }, [pathname]);
  useEffect(() => {
    const glow = (event: PointerEvent) => {
      const target = (event.target as Element | null)?.closest<HTMLElement>('button,a.button,[role="button"],.home-intro-link,.account-switch');
      if (!target) return;
      const rect = target.getBoundingClientRect();
      target.style.setProperty('--cursor-x', `${event.clientX - rect.left}px`);
      target.style.setProperty('--cursor-y', `${event.clientY - rect.top}px`);
    };
    document.addEventListener('pointermove', glow);
    const saved = localStorage.getItem('essenceza-theme');
    const next = saved === 'light' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    setTheme(next);
    const update = () => setCount(readCart().reduce((total, item) => total + item.quantity, 0));
    update();
    window.addEventListener('essenceza-cart-change', update);
    window.addEventListener('storage', update);
    return () => {
      document.removeEventListener('pointermove', glow);
      window.removeEventListener('essenceza-cart-change', update);
      window.removeEventListener('storage', update);
    };
  }, []);

  return <header className="site-header mega-header" ref={header}>
    <div className="mega-bar">
      <Link href="/" className="brand-mark mega-brand" aria-label="Essenceza home"><img src="/EssencezaLOGO.png" alt="Essenceza" /></Link>
      <button className={`mega-menu-toggle${menuOpen ? ' is-open' : ''}`} type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}><span/><span/></button>
      <nav className="mega-primary" aria-label="Main navigation">
        <Link href="/" {...navLink('/')}>Home</Link>
        <Link href="/products" {...navLink('/products')}>Fragrances</Link>
        <Link href="/story" {...navLink('/story')}>Our story</Link>
        <Link href="/journal" {...navLink('/journal')}>Journal</Link>
        <Link href="/faq" {...navLink('/faq')}>Discover</Link>
      </nav>
      <div className="mega-actions"><button className="theme-toggle" onClick={()=>{const next=theme==='dark'?'light':'dark';setTheme(next);document.documentElement.dataset.theme=next;localStorage.setItem('essenceza-theme',next)}} aria-label={`Switch to ${theme==='dark'?'light':'dark'} mode`} title={`Switch to ${theme==='dark'?'light':'dark'} mode`}>{theme==='dark'?'☼':'◐'}</button><Link href="/account" className="mega-account">Account</Link><Link href="/contact" className="mega-care">Contact</Link><Link href="/cart" className="bag-link" aria-label={`Your bag, ${count} items`}><svg className="bag-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l1 13H4L5 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></svg><span className="bag-count">Bag ({count})</span></Link></div>
    </div>
    <nav className={`mobile-nav${menuOpen ? ' is-open' : ''}`} aria-label="Mobile navigation" aria-hidden={!menuOpen}>
      <Link href="/" {...navLink('/')}>Home</Link><Link href="/products" {...navLink('/products')}>Fragrances</Link><Link href="/story" {...navLink('/story')}>Our story</Link><Link href="/journal" {...navLink('/journal')}>Journal</Link><Link href="/faq" {...navLink('/faq')}>Discover</Link><Link href="/account" {...navLink('/account')}>Account</Link><Link href="/contact" {...navLink('/contact')}>Contact</Link>
    </nav>
  </header>;
}
