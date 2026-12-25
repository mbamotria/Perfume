import Link from 'next/link';

const principles = [
  { number: '01', title: 'Choose with intention', text: 'A considered edit makes room for fragrances worth returning to, from everyday signatures to something saved for a special evening.' },
  { number: '02', title: 'Make discovery personal', text: 'Decants let you live with a scent, learn how it wears, and decide what belongs in your own collection.' },
  { number: '03', title: 'Keep what lingers', text: 'The best fragrance is the one that becomes part of your story: remembered in places, rituals, and small moments.' },
];

export default function StoryPage() {
  return <main className="journal-editorial story-editorial">
    <section className="journal-title-block story-title-block"><div><p className="eyebrow">THE HOUSE OF ESSENCEZA</p><h1>MORE THAN<br/><span>FRAGRANCE</span></h1><p className="journal-issue">A NOTE ON SCENT, MEMORY & THE EVERYDAY</p></div><p className="journal-side-note">A PERSONAL<br/>RITUAL OF SCENT<br/><br/>MADE TO LINGER</p></section>
    <section className="journal-feature story-feature"><div className="journal-feature-copy"><p className="eyebrow">OUR POINT OF VIEW</p><h2>Fragrance should feel personal.</h2><p>A scent can be a first impression, a familiar comfort, or a small reminder of where you have been. Essenceza is a place to discover perfumes and decants at your own pace.</p><p>Start with a note you love. Leave room for surprise. Make the scent your own.</p><Link className="journal-read-link" href="/products">Explore our fragrances <span>→</span></Link></div><div className="journal-feature-image story-feature-image"><img src="/home-sculpture.jpg" alt="Marble sculpture and deep red flowers in warm light"/><span>SCENTS CREATE STORIES<br/>ESSENCEZA · EST. WITH CARE</span></div></section>
    <section className="story-principles" aria-label="Our fragrance philosophy">{principles.map((item) => <article key={item.number}><span className="step-number">{item.number}</span><h2>{item.title}</h2><p>{item.text}</p></article>)}</section>
    <section className="journal-newsletter story-invitation"><div><p className="eyebrow">FIND YOUR NEXT CHAPTER</p><h2>A scent that stays<br/>with you.</h2></div><p>Explore the collection and find the fragrance that feels like it has always been yours.</p><Link className="button button-dark" href="/products">Discover the collection <span>→</span></Link><img src="/fragrance-story-strip.jpg" alt="A flower and pomegranate on dark stone"/></section>
  </main>;
}
