"use client";

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { perfumes, type Perfume } from '../../src/lib/products';
import { addToCart } from '../../src/lib/cart';
const tabs = ['All', 'Signature', 'Inspired', 'Decants'];

export default function ProductsPage() {
  const [items] = useState<Perfume[]>(perfumes);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('featured');
  const [category, setCategory] = useState('All');
  const visible = useMemo(() => {
    const filtered = items.filter((item) => {
      const text = `${item.name} ${item.description} ${item.notes.top} ${item.notes.heart} ${item.notes.base}`.toLowerCase();
      const matchesQuery = text.includes(query.trim().toLowerCase());
      const matchesCategory = category === 'All' || (category === 'Inspired' ? text.includes('inspired') || text.includes('impression') : category === 'Decants' ? text.includes('decant') || /\b\d+\s?ml\b/.test(text) || text.includes('oil') : !text.includes('inspired') && !text.includes('impression') && !text.includes('decant'));
      return matchesQuery && matchesCategory;
    });
    return [...filtered].sort((a, b) => sort === 'name' ? a.name.localeCompare(b.name) : sort === 'price-low' ? Number(a.price) - Number(b.price) : sort === 'price-high' ? Number(b.price) - Number(a.price) : 0);
  }, [items, query, sort, category]);
  return <main className="catalog-page"><section className="catalog-visual-banner"><img src="/fragrance-banner.jpg" alt="Essenceza perfume bottle beside roses and a classical sculpture"/><div><p>THE ESSENCEZA COLLECTION</p><h1>Find your fragrance.</h1><span>Explore a world of scent, chosen to stay with you.</span></div></section><section className="catalog-header"><p className="eyebrow">THE COLLECTION</p><h1>All fragrances</h1><p>Find your next favourite, one note at a time.</p></section>
    <nav className="catalog-tabs" aria-label="Fragrance categories">{tabs.map((tab) => <button key={tab} className={category === tab ? 'active' : ''} onClick={() => setCategory(tab)}>{tab}</button>)}</nav>
    <section className="catalog-body"><div className="catalog-toolbar"><p>{visible.length} {visible.length === 1 ? 'fragrance' : 'fragrances'}</p><div className="catalog-tools"><label className="catalog-search"><span className="sr-only">Search fragrances</span><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search fragrances"/></label><label className="catalog-sort"><span>Sort by</span><select value={sort} onChange={(event) => setSort(event.target.value)}><option value="featured">Featured</option><option value="name">Name</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option></select></label></div></div>
      {visible.length ? <div className="catalog-grid">{visible.map((item, index) => <article className="catalog-product" key={item.id} onPointerMove={(event)=>{if(event.pointerType==='touch')return;const r=event.currentTarget.getBoundingClientRect();const x=(event.clientX-r.left)/r.width;const y=(event.clientY-r.top)/r.height;event.currentTarget.style.setProperty('--tilt-x',`${(0.5-y)*10}deg`);event.currentTarget.style.setProperty('--tilt-y',`${(x-0.5)*12}deg`);event.currentTarget.style.setProperty('--spot-x',`${x*100}%`);event.currentTarget.style.setProperty('--spot-y',`${y*100}%`)}} onPointerLeave={(event)=>{event.currentTarget.style.setProperty('--tilt-x','0deg');event.currentTarget.style.setProperty('--tilt-y','0deg')}}><Link className="catalog-product-link" href={`/products/${item.id}`}><div className={`catalog-product-image catalog-tone-${index % 6}`}><img src={item.image_url} alt={item.name} loading="lazy" onError={(event) => { event.currentTarget.style.display = 'none'; }}/><small>100 ML · EAU DE PARFUM</small></div><h2>{item.name}</h2><p>{item.description}</p><strong>{item.price ? <>R {item.price} <small className="ref-price">reference*</small></> : 'Price on request'}</strong></Link>{item.price ? <button className="button button-dark catalog-add" onClick={() => addToCart({ id: item.id, name: item.name, price: Number(item.price), image_url: item.image_url })}>Add to bag <span>→</span></button> : <a className="button button-dark catalog-add" href={`mailto:hello@essenceza.co.za?subject=${encodeURIComponent(`${item.name} availability`)}`}>Ask availability <span>→</span></a>}</article>)}</div> : <div className="state-message"><h2>No fragrances found</h2><p>Try another name or note.</p></div>}
    </section><section className="fragrance-story-strip"><img src="/fragrance-story-strip.jpg" alt="More than fragrance: a dark red flower and split pomegranate on stone, with an invitation to explore our story."/></section></main>;
}
