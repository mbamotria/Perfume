import Link from 'next/link';

export default function StoryPage() {
  return <main className="content-page story-page"><p className="eyebrow">The house of Essenceza</p><h1>Fragrance should<br />feel <em>personal.</em></h1><p className="lead">A scent can be a first impression, a familiar comfort, or a small reminder of where you have been.</p><section className="story-panel"><div className="story-monogram"><img src="/EssencezaLOGO.png" alt="Essenceza gold monogram" /></div><div><p className="eyebrow">Our point of view</p><h2>Follow the note that stays with you</h2><p>Essenceza is a place to discover perfumes and decants at your own pace. We believe finding a fragrance should feel like curiosity: smelling something new, noticing what changes, and returning to the one that feels right.</p><p>Start with a note you love. Leave room for surprise. Make the scent your own.</p><Link className="text-link" href="/products">Explore the collection <span>→</span></Link></div></section></main>;
}
