import Link from 'next/link';
import { perfumes } from '../../src/lib/products';

const stories = [
  { category: 'GUIDE', title: 'The layering ritual', date: 'OCT 14, 2024', copy: 'How to combine fragrances like a perfumer — and create a scent that is entirely yours.', image: perfumes[1].image_url },
  { category: 'EDUCATION', title: 'A closer look at perfume notes', date: 'OCT 03, 2024', copy: 'From radiant top notes to lingering base notes, explore the ingredients that tell a story.', image: perfumes[2].image_url },
  { category: 'GUIDE', title: 'Finding your signature scent', date: 'SEP 21, 2024', copy: 'A thoughtful guide to choosing a fragrance that feels unmistakably like you.', image: perfumes[0].image_url },
  { category: 'HISTORY', title: 'A brief history of perfumery', date: 'SEP 08, 2024', copy: 'From ancient rituals to modern icons, a journey through scent and civilization.', image: perfumes[3].image_url },
];

export default function JournalPage() {
  return <main className="journal-editorial">
    <section className="journal-title-block"><div><p className="eyebrow">THE ESSENCEZA JOURNAL</p><h1>THE<br/><span>SCENT JOURNAL</span></h1><p className="journal-issue">VOL. 01&nbsp;&nbsp; ISSUE 03&nbsp;&nbsp; —&nbsp;&nbsp; NOV 2024</p></div><p className="journal-side-note">A FRAGRANCE JOURNAL<br/>FOR A MORE<br/>SENSORY WORLD<br/><br/>BEAUTY LIVES LONGER THAN TIME</p></section>
    <section className="journal-feature"><div className="journal-feature-copy"><p className="eyebrow">FEATURED</p><h2>The art of<br/>leaving an<br/>impression</h2><p>Fragrance is more than scent — it is a footprint, a feeling, a final glance. Explore how the right fragrance can linger in memory long after you have gone.</p><Link className="journal-read-link" href="/products">Read the full story <span>→</span></Link></div><Link className="journal-feature-image" href={`/products/${perfumes[0].id}`}><img src="/home-sculpture.jpg" alt="A quiet, sculptural fragrance scene in warm light"/><span>NOTES ON SCENT<br/>AND MEMORY</span></Link></section>
    <section className="journal-stories" id="stories" aria-label="Journal stories">{stories.map((story, index) => <article className="journal-story" key={story.title}><Link href={`/products/${perfumes[index].id}`} className="journal-story-image"><img src={story.image} alt={story.title}/></Link><p className="journal-category">{story.category}</p><h2>{story.title}</h2><time>{story.date}</time><p>{story.copy}</p><Link className="journal-read-link" href={`/products/${perfumes[index].id}`}>Read more <span>→</span></Link></article>)}</section>
    <section className="journal-newsletter" id="newsletter"><div><p className="eyebrow">A NOTE FROM US</p><h2>The next chapter<br/>smells better together.</h2></div><p>Join our newsletter for exclusive stories, new releases, and a more beautiful inbox.</p><Link className="button button-dark" href="/account">Join the community <span>→</span></Link><img src="/account-editorial.jpg" alt="Warm fragrance still life with flowers and sculpture"/></section>
    <section className="journal-lower-stories"><Link href="/story"><img src="/fragrance-story-strip.jpg" alt="A dark flower and pomegranate arranged on stone"/><span>PLACES</span><h2>Scented destinations</h2><p>Discover the places and memories that shape a fragrance.</p></Link><Link href="/products"><img src={perfumes[4].image_url} alt={perfumes[4].name}/><span>INTERVIEWS</span><h2>In conversation with scent</h2><p>On memory, identity and the rituals we return to.</p></Link><Link href="/products"><img src={perfumes[5].image_url} alt={perfumes[5].name}/><span>CULTURE</span><h2>Fragrance in film</h2><p>When scent becomes a character of its own.</p></Link></section>
  </main>;
}
