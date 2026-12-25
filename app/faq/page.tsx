import Link from 'next/link';

const groups = [
  { title: 'Fragrance and ingredients', icon: '♧', questions: [
    ['What makes Essenceza fragrances unique?', 'We curate fragrances with distinct character, from fresh and luminous to deep and richly layered. Explore the notes on each product page to find a scent that feels like you.'],
    ['Are your fragrances made with natural ingredients?', 'Fragrances use a considered blend of aromatic ingredients. For specific ingredient information, contact us with the product name.'],
    ['Are your products vegan and cruelty-free?', 'Product standards can vary by brand. Contact our team about a specific fragrance and we’ll help check its details.'],
    ['Do you offer allergen information?', 'Please contact us with the fragrance you are interested in so we can help with available product information.'],
  ]},
  { title: 'Orders and payments', icon: '▤', questions: [
    ['What payment methods do you accept?', 'Payment arrangements are confirmed with your order. Checkout currently supports a bKash payment request or a card payment link by email.'],
    ['Can I modify or cancel my order?', 'Contact customer care as soon as possible with your order details. We’ll let you know what changes can still be made.'],
    ['Will I receive an order confirmation?', 'Order requests are sent to our customer care team. We’ll reply to confirm your order and next steps.'],
    ['Do you offer gift wrapping?', 'Ask us about gift presentation when you contact us about your order.'],
  ]},
  { title: 'Shipping and delivery', icon: '♧', questions: [
    ['Where do you ship?', 'Please contact us with your delivery location and we’ll confirm whether we can deliver there.'],
    ['How long does delivery take?', 'Delivery timing depends on your location and will be confirmed by our team with your order.'],
    ['How can I track my order?', 'Contact us with your order details and we’ll share the latest delivery update.'],
    ['What happens if my order is delayed?', 'We’ll keep you updated if delivery timing changes. You can also contact customer care for help.'],
  ]},
  { title: 'Returns and exchanges', icon: '◇', questions: [
    ['What is your return policy?', 'For help with a return or exchange, contact customer care with your order details so we can review your request.'],
    ['How do I initiate a return or exchange?', 'Send us your order details and the reason for your request. Our team will guide you through the next steps.'],
    ['Are there any items that cannot be returned?', 'Return eligibility can depend on the item and its condition. Contact us before sending anything back.'],
    ['How long does it take to process a refund?', 'Once a return is reviewed, our team will confirm the next steps and timing with you.'],
  ]},
  { title: 'Perfume care and storage', icon: '♙', questions: [
    ['How should I store my fragrance?', 'Keep your bottle in a cool, dry place away from direct sunlight and sudden temperature changes.'],
    ['Does fragrance expire?', 'With proper storage, fragrance can last for years. Changes in colour or scent can indicate it has aged.'],
    ['Can I take my perfume on a plane?', 'Travel rules vary by airline and route. Check your airline’s current liquid limits before flying.'],
    ['How can I make my scent last longer?', 'Apply to moisturized skin and pulse points. Avoid rubbing the fragrance after applying.'],
  ]},
];

export default function FAQPage() {
  return <main className="discover-page"><header className="discover-hero"><div><p className="eyebrow">DISCOVER</p><h1>Questions, answered.</h1><p>Everything you need to know about Essenceza, from our fragrances to your order and beyond.</p></div><span>MORE<br/>THAN A SCENT.<br/>A STORY.</span></header><div className="discover-body"><section className="discover-groups" aria-label="Frequently asked questions">{groups.map((group, groupIndex)=><section className="discover-group" key={group.title}><h2><span>{String(groupIndex+1).padStart(2,'0')}</span>{group.title}<i>{group.icon}</i></h2>{group.questions.map(([question, answer])=><details key={question}><summary>{question}<b>+</b></summary><p>{answer}</p></details>)}</section>)}</section><aside className="discover-aside"><img src="/discover-editorial.jpg" alt="Essenceza perfume on stone in an arched, sunset-lit setting"/><div><h2>Still<br/>questions?</h2><p>Our team is here to help. Reach out anytime and we’ll get back to you as soon as possible.</p><Link href="/contact" className="button button-dark">Contact support <span>→</span></Link></div></aside></div></main>;
}
