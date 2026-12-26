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
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const q = gsap.utils.selector(root);
      gsap.to(q('.reading-progress'), { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } });
      gsap.timeline({defaults:{ease:'power3.out'}})
        .from(q('.hero h1 > span'),{y:32,opacity:0,duration:0.95,stagger:0.13})
        .from(q('.hero-intro,.hero-sub,.hero-links'),{y:14,opacity:0,duration:.65,stagger:.08},.35)
        .from(q('.hero-sculpture'),{scale:.78,rotation:-16,opacity:0,duration:1.4,transformOrigin:'50% 50%'},0);
      gsap.to(q('.sculpture-rings'),{rotation:36,transformOrigin:'50% 50%',ease:'none',scrollTrigger:{trigger:q('.hero')[0],start:'top top',end:'bottom top',scrub:1}});
      q('.section-heading-row h2,.experience-grid h2,.native-grid h2,.product-quote h2,.project-card h3').forEach(el=>{
        gsap.from(el,{y:24,duration:.8,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 94%',once:true}});
      });
    });
    return () => media.revert();
  },{scope:root});
  return <div ref={root}>{children}</div>;
}
