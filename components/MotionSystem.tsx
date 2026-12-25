'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function MotionSystem() {
  const pathname = usePathname();
  useEffect(() => {
    const page = document.querySelector<HTMLElement>('body > main');
    if (!page) return;
    page.classList.remove('route-enter');
    void page.offsetWidth;
    page.classList.add('route-enter');
  }, [pathname]);
  useEffect(() => {
    const selector = 'main > section, main > article, main .section-heading, main .collection-card, main .catalog-product, main .journal-story, main .journal-feature, main .checkout-step, main .bag-row';
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const reveal = (root: ParentNode = document) => {
      const targets = root.querySelectorAll<HTMLElement>(selector);
      targets.forEach((target) => {
        if (target.dataset.motionReady) return;
        target.dataset.motionReady = 'true';
        if (!reduced && target.getBoundingClientRect().top >= window.innerHeight) target.classList.add('motion-reveal');
        else target.classList.add('motion-visible');
        observer?.observe(target);
      });
    };
    const observer = reduced ? null : new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('motion-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -35px 0px' });

    reveal();
    const mutationObserver = new MutationObserver(() => reveal());
    mutationObserver.observe(document.body, { childList: true, subtree: true });
    return () => { mutationObserver.disconnect(); observer?.disconnect(); };
  }, []);

  return null;
}
