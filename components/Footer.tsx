import Link from 'next/link';

export default function Footer() {
  return <footer className="site-footer"><div className="footer-main"><Link href="/" className="footer-brand"><img src="/EssencezaLOGO.png" alt="Essenceza" /><span>Perfume · Decants</span></Link><p>Fragrance, found slowly and remembered for longer.</p><nav aria-label="Footer navigation"><Link href="/products">Fragrances</Link><Link href="/story">Our story</Link><Link href="/journal">Journal</Link><Link href="/faq">Questions</Link><Link href="/contact">Contact</Link></nav></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Essenceza</span><span>Scent beyond ordinary</span></div></footer>;
}
