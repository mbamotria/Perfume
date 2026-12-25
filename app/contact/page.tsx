import Link from 'next/link';

const questions = [
  ['Where do you ship?', 'Delivery options and timing are confirmed with each order. Contact us if you would like to check a destination first.'],
  ['What is your return policy?', 'For help with a return or exchange, contact our care team with your order details.'],
  ['How can I get product assistance?', 'Tell us what you enjoy wearing and we’ll help you find a fragrance to explore.'],
];

export default function ContactPage() {
  return <main className="contact-editorial">
    <section className="contact-hero"><img src="/contact-hero.jpg" alt="Essenceza perfume with a classical sculpture and deep red flowers"/></section>
    <div className="contact-inner"><section className="contact-main"><p className="eyebrow">CUSTOMER CARE</p><h1>We would love to<br/>hear from you.</h1><p className="contact-intro">Whether you have a question, need assistance with an order, or simply want to share your experience, our team is here for you.</p>
      <div className="contact-grid"><form className="contact-message-form" action="mailto:hello@essenceza.co.za" method="get" encType="text/plain"><div className="contact-input-row"><label>Name<input name="name" autoComplete="name" required/></label><label>Email<input name="email" type="email" autoComplete="email" required/></label></div><label>Order number <small>(optional)</small><input name="order"/></label><label>Subject<select name="subject" defaultValue="General enquiry"><option>General enquiry</option><option>Order support</option><option>Fragrance guidance</option><option>Delivery and returns</option></select></label><label>Message<textarea name="body" rows={5} required/></label><button className="button button-dark" type="submit">Send message <span>→</span></button></form>
      <aside className="contact-direct"><div><p className="eyebrow">REACH US DIRECTLY</p><a className="contact-email" href="mailto:hello@essenceza.co.za"><span>✉</span><span><strong>hello@essenceza.co.za</strong><small>We typically respond within 24 hours.</small></span></a></div><div><p className="eyebrow">FOLLOW ALONG</p><div className="contact-socials"><a href="https://instagram.com" aria-label="Instagram">◎</a><a href="https://tiktok.com" aria-label="TikTok">♪</a><a href="https://pinterest.com" aria-label="Pinterest">℘</a><a href="https://youtube.com" aria-label="YouTube">▷</a></div></div><blockquote>“Beautiful scents,<br/>exceptional people.”<small>— AN ESSENCEZA CUSTOMER</small></blockquote></aside></div></section>
      <section className="contact-bottom"><div className="contact-faq"><div className="contact-faq-head"><p className="eyebrow">FREQUENTLY ASKED QUESTIONS</p><Link href="/faq">View all FAQs <span>→</span></Link></div>{questions.map(([question, answer])=><details key={question}><summary>{question}<b>+</b></summary><p>{answer}</p></details>)}</div><Link className="contact-care-image" href="/faq"><img src="/contact-care.jpg" alt="A more personal kind of care. Explore our pages."/></Link></section>
      <section className="contact-services"><Link href="/faq"><span>◇</span><strong>Shipping information</strong><small>Delivery details and timing →</small></Link><Link href="/faq"><span>↶</span><strong>Returns &amp; exchanges</strong><small>Hassle-free support →</small></Link><Link href="/products"><span>✧</span><strong>Product assistance</strong><small>Fragrance guidance →</small></Link></section>
    </div>
  </main>;
}
