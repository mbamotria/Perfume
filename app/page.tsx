"use client";

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { perfumes } from '../src/lib/products';

function BottleArtwork({ src, productId, animateLiquid, motionKey, direction }: { src: string; productId: string; animateLiquid: boolean; motionKey: number; direction: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const motion = useRef({ impulse: 0, tilt: 0 });

  useEffect(() => {
    if (animateLiquid && motionKey) motion.current.impulse = Math.max(-1, Math.min(1, motion.current.impulse + direction * 0.8));
  }, [animateLiquid, motionKey, direction]);

  useEffect(() => {
    if (!animateLiquid) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const image = new Image();
    image.src = src;
    let frame = 0;
    let live = true;
    let usable = false;
    const draw = () => {
      if (!live) return;
      const rect = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = Math.max(1, Math.round(rect.width * ratio));
      const height = Math.max(1, Math.round(rect.height * ratio));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      if (image.complete && image.naturalWidth) {
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        ctx.clearRect(0, 0, rect.width, rect.height);
        const crop = { x: 0, y: 0, w: 1, h: 1 };
        const cropWidth = image.naturalWidth * crop.w;
        const cropHeight = image.naturalHeight * crop.h;
        const scale = Math.min(rect.width / cropWidth, rect.height / cropHeight);
        const dw = cropWidth * scale;
        const dh = cropHeight * scale;
        const dx = (rect.width - dw) / 2;
        const dy = (rect.height - dh) / 2;
        ctx.drawImage(image, image.naturalWidth * crop.x, image.naturalHeight * crop.y, cropWidth, cropHeight, dx, dy, dw, dh);

        // Warp only the visible juice panel; every other source pixel is copied unchanged.
        // These normalized bounds sit below the Hawas Ice label and inside the glass walls.
        if (Math.abs(motion.current.tilt) > 0.035) {
          const bounds = { left: .2, right: .8, top: .62, bottom: .83 };
          const tilt = motion.current.tilt;
          const sourceX = image.naturalWidth * (crop.x + bounds.left * crop.w);
          const sourceY = image.naturalHeight * (crop.y + bounds.top * crop.h);
          const sourceW = image.naturalWidth * (bounds.right - bounds.left) * crop.w;
          const sourceH = image.naturalHeight * (bounds.bottom - bounds.top) * crop.h;
          const destX = dx + dw * bounds.left;
          const destY = dy + dh * bounds.top;
          const destW = dw * (bounds.right - bounds.left);
          const destH = dh * (bounds.bottom - bounds.top);
          ctx.clearRect(destX, destY, destW, destH);
          for (let column = 0; column < 52; column++) {
            const part = column / 52;
            const shift = (tilt * (part - .5) * .18 + Math.sin(part * Math.PI * 2 + tilt) * Math.abs(tilt) * .012) * sourceH;
            const sx = sourceX + part * sourceW;
            const sw = sourceW / 52 + .8;
            ctx.drawImage(image, sx, sourceY + shift, sw, sourceH, destX + part * destW, destY, destW / 52 + .8, destH);
          }
        }
      }
      motion.current.impulse *= .91;
      motion.current.tilt += (motion.current.impulse - motion.current.tilt) * .18;
      motion.current.tilt *= .985;
      if (usable) frame = requestAnimationFrame(draw);
    };
    image.onload = () => {
      if (!live) return;
      try {
        usable = true;
        frame = requestAnimationFrame(draw);
      } catch {
        usable = false;
      }
    };
    image.onerror = () => { live = false; };
    return () => { live = false; cancelAnimationFrame(frame); };
  }, [src, animateLiquid]);

  return <span className="rb__artbox">{animateLiquid && <img className="rb__artwork rb__artwork-fallback" src={src} alt="" draggable={false} />}{animateLiquid ? <canvas ref={canvasRef} className="rb__artwork rb__artwork-canvas" aria-hidden="true" /> : <img className="rb__artwork" src={src} alt="" draggable={false} />}</span>;
}

export default function HomePage() {
  const [active, setActive] = useState(0);
  const [motion, setMotion] = useState({ key: 0, direction: 0 });
  const ring = useRef<HTMLDivElement>(null);
  const drag = useRef({ pointer: -1, x: 0, moved: false });
  const turn = useCallback((direction: number) => {
    setActive((current) => (current + direction + perfumes.length) % perfumes.length);
    setMotion((current) => ({ key: current.key + 1, direction }));
  }, []);

  useEffect(() => {
    const el = ring.current;
    if (!el) return;
    const key = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') { event.preventDefault(); turn(1); }
      if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') { event.preventDefault(); turn(-1); }
    };
    el.addEventListener('keydown', key);
    return () => { el.removeEventListener('keydown', key); };
  }, [turn]);

  const relative=(index:number)=>{let offset=index-active;if(offset>1)offset-=perfumes.length;if(offset< -1)offset+=perfumes.length;return offset};
  const product=perfumes[active];
  return <main className="dash-inspired-home">
    <section className="home-intro" aria-labelledby="home-intro-title">
      <img className="home-intro-image" src="/home-sculpture.jpg" alt="A serene marble sculpture framed by deep red flowers and drapery" fetchPriority="high" />
      <div className="home-intro-shade" />
      <div className="home-intro-copy">
        <p className="home-intro-eyebrow">A WORLD OF SCENT</p>
        <h1 id="home-intro-title">Find the scent<br />that feels like <em>you.</em></h1>
        <p className="home-intro-description">Thoughtfully chosen fragrances for the moments that linger long after you leave.</p>
        <a className="home-intro-link" href="#collection" onPointerMove={(event)=>{const r=event.currentTarget.getBoundingClientRect();event.currentTarget.style.setProperty('--cursor-x',`${event.clientX-r.left}px`);event.currentTarget.style.setProperty('--cursor-y',`${event.clientY-r.top}px`)}}>Explore the collection <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 5l7 7-7 7"/></svg></a>
      </div>
    </section>
    <section className="ring" ref={ring} tabIndex={0} role="region" aria-roledescription="carousel" aria-label="Essenceza fragrances, turning circle" onPointerDown={(event)=>{if(event.button!==0||(event.target instanceof Element&&event.target.closest('button')))return;drag.current={pointer:event.pointerId,x:event.clientX,moved:false};event.currentTarget.setPointerCapture(event.pointerId)}} onPointerMove={(event)=>{if(drag.current.pointer!==event.pointerId)return;const dx=event.clientX-drag.current.x;if(Math.abs(dx)>18){drag.current.moved=true;drag.current.x=event.clientX;turn(dx<0?1:-1)}}} onPointerUp={(event)=>{if(drag.current.pointer===event.pointerId){drag.current.pointer=-1;window.setTimeout(()=>drag.current.moved=false,250)}}} onClickCapture={(event)=>{if(drag.current.moved){event.preventDefault();event.stopPropagation()}}}>
      <div className="ring-track" aria-live="polite">
        {perfumes.map((item,index)=>{let offset=index-active;if(offset>perfumes.length/2)offset-=perfumes.length;if(offset< -perfumes.length/2)offset+=perfumes.length;const depth=offset===0?1:Math.max(.72,1-Math.abs(offset)*.035);return <Link href={`/products/${item.id}`} key={item.id} className={`rb${offset===0?' rb--active':''}`} aria-hidden={Math.abs(offset)>2} tabIndex={Math.abs(offset)>2?-1:0} onPointerMove={(event)=>{if(event.pointerType==='touch')return;const r=event.currentTarget.getBoundingClientRect();const x=(event.clientX-r.left)/r.width;const y=(event.clientY-r.top)/r.height;event.currentTarget.style.setProperty('--card-tilt-x',`${(0.5-y)*9}deg`);event.currentTarget.style.setProperty('--card-tilt-y',`${(x-0.5)*11}deg`)}} onPointerLeave={(event)=>{event.currentTarget.style.setProperty('--card-tilt-x','0deg');event.currentTarget.style.setProperty('--card-tilt-y','0deg')}} style={{'--position':offset,'--depth':depth,'--blur':'0px',zIndex:Math.round(depth*10)} as React.CSSProperties}>
          <div className={`rb__photo bottle--${item.id}`}><div className="rb__artbox"><img className="rb__artwork" src={item.image_url} alt={item.name} loading={Math.abs(offset)>2?'lazy':'eager'}/></div><div className="rb-card-copy"><small>{item.name.split(' ')[0].toUpperCase()}</small><h2>{item.name}</h2><p>{item.notes.top}</p><span>Explore scent <b>↗</b></span></div></div>
        </Link>})}
      </div>
      <button className="ring-arrow ring-arrow--left" onPointerMove={(e)=>{const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--cursor-x',`${e.clientX-r.left}px`);e.currentTarget.style.setProperty('--cursor-y',`${e.clientY-r.top}px`)}} onClick={()=>turn(-1)} aria-label="Previous perfume"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5 8 12l7 7"/></svg></button>
      <button className="ring-arrow ring-arrow--right" onPointerMove={(e)=>{const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--cursor-x',`${e.clientX-r.left}px`);e.currentTarget.style.setProperty('--cursor-y',`${e.clientY-r.top}px`)}} onClick={()=>turn(1)} aria-label="Next perfume"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></button>
      <div className="ring-caption" key={product.id}><span>ESSENCEZA · THE SCENT EDIT</span><h1>{product.name}</h1><p>{product.notes.top}</p><Link href={`/products/${product.id}`}>Discover fragrance <b>→</b></Link></div>
      <div className="ring-pagination">{perfumes.map((item,index)=><button key={item.id} className={active===index?'is-current':''} onClick={()=>{const d=relative(index);turn(d||1)}} aria-label={`Show ${item.name}`} aria-pressed={active===index}/>)}</div>
      <span className="ring-instruction">DRAG OR USE THE ARROWS</span>
    </section>
    <section id="collection" className="ring-products section-shell"><header><p className="eyebrow">THE COLLECTION</p><h2>Find the one that feels like <em>you.</em></h2></header><div className="ring-product-grid">{perfumes.map((item,index)=><Link href={`/products/${item.id}`} key={item.id} className="ring-product-card" onPointerMove={(event)=>{if(event.pointerType==='touch')return;const r=event.currentTarget.getBoundingClientRect();const x=(event.clientX-r.left)/r.width;const y=(event.clientY-r.top)/r.height;event.currentTarget.style.setProperty('--tilt-x',`${(0.5-y)*12}deg`);event.currentTarget.style.setProperty('--tilt-y',`${(x-0.5)*14}deg`);event.currentTarget.style.setProperty('--spot-x',`${x*100}%`);event.currentTarget.style.setProperty('--spot-y',`${y*100}%`)}} onPointerLeave={(event)=>{event.currentTarget.style.setProperty('--tilt-x','0deg');event.currentTarget.style.setProperty('--tilt-y','0deg')}}><div className={`bottle--${item.id}`}><span>0{index+1}</span><img src={item.image_url} alt={item.name} loading="lazy" onError={(event)=>{event.currentTarget.closest('.ring-product-card')?.classList.add('image-missing')}}/></div><h3>{item.name}</h3><p>{item.description}</p><b>Explore the scent <i>→</i></b></Link>)}</div></section>
  </main>;
}
