"use client";

import Link from 'next/link';
import { useState } from 'react';
import { useParams } from 'next/navigation';
import { addToCart } from '../../../src/lib/cart';
import { findPerfume } from '../../../src/lib/products';
export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const item = findPerfume(id);
  const [added, setAdded] = useState(false);
  if (!item) return <main className="content-page"><h1>Fragrance not found</h1><Link className="text-link" href="/products">Back to the collection →</Link></main>;
  return <main className="detail-page"><div className="detail-image"><img src={item.image_url} alt={item.name} /></div><section className="detail-copy"><p className="eyebrow">Essenceza · 100 ml Eau de Parfum</p><h1>{item.name}</h1><strong className="detail-price">{item.price ? <>R {item.price} <small className="ref-price">reference*</small></> : 'Price on request'}</strong><p>{item.description}</p><div className="detail-rule"/><p className="detail-caption">A LITTLE MORE ABOUT THIS SCENT</p><dl className="note-list"><div><dt>Top notes</dt><dd>{item.notes.top}</dd></div><div><dt>Heart notes</dt><dd>{item.notes.heart}</dd></div><div><dt>Base notes</dt><dd>{item.notes.base}</dd></div></dl>{item.price ? <button className="button button-dark" onClick={() => { addToCart({ id: item.id, name: item.name, price: Number(item.price), image_url: item.image_url }); setAdded(true); }}>{added ? 'Added to your bag' : 'Add to bag'} <span>→</span></button> : <a className="button button-dark" href={`mailto:hello@essenceza.co.za?subject=${encodeURIComponent(`${item.name} availability`)}`}>Ask about availability <span>→</span></a>}{item.price > 0 && <p className="price-note">Reference price from <a href={item.source} target="_blank" rel="noreferrer">The Aromatologist</a>. Set your own shop price before taking orders.</p>}<Link className="detail-back" href="/products">← Back to all fragrances</Link></section></main>;
}
