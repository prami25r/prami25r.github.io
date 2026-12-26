'use client';

import { useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function MotionShell({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add({
      motion: '(prefers-reduced-motion: no-preference)',
      desktop: '(min-width: 901px) and (pointer: fine)',
    }, ({ conditions }) => {
      if (!conditions?.motion) return;
      const q = gsap.utils.selector(root);
      const hero = q('.hero-copy > *');
      gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.65 } })
        .from(hero, { y: 18, opacity: 0, stagger: 0.075 })
        .from(q('.hero-art .core, .hero-art .orbit-node'), { scale: 0.94, opacity: 0, stagger: 0.09 }, 0.2);
      q('.section-label, .section-heading-row, .native-row, .project-card, .system-story, .contribution-row').forEach((element) => {
        gsap.from(element, { y: 20, opacity: 0, duration: 0.55, ease: 'power2.out',
          scrollTrigger: { trigger: element, start: 'top 96%', once: true } });
      });
      if (conditions.desktop) {
        const art = q('.hero-art')[0] as HTMLElement | undefined;
        if (!art) return;
        const x = gsap.quickTo(art, 'x', { duration: 0.6, ease: 'power3.out' });
        const y = gsap.quickTo(art, 'y', { duration: 0.6, ease: 'power3.out' });
        const move = (e: PointerEvent) => {
          const rect = art.getBoundingClientRect();
          x((e.clientX - rect.left - rect.width / 2) * 0.035);
          y((e.clientY - rect.top - rect.height / 2) * 0.035);
        };
        const leave = () => { x(0); y(0); };
        art.addEventListener('pointermove', move);
        art.addEventListener('pointerleave', leave);
        return () => {
          art.removeEventListener('pointermove', move);
          art.removeEventListener('pointerleave', leave);
        };
      }
    });
    return () => media.revert();
  }, { scope: root });
  return <div ref={root}>{children}</div>;
}
