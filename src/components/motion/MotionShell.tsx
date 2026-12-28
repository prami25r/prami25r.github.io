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
    media.add({ motion:'(prefers-reduced-motion: no-preference)', desktop:'(min-width:761px) and (pointer:fine)' }, ({conditions}) => {
      if(!conditions?.motion) return;
      const q = gsap.utils.selector(root);
      gsap.timeline({defaults:{ease:'power3.out'}})
        .from(q('.hero h1'),{y:38,opacity:0,duration:.85})
        .from(q('.hero-statement,.hero-intro,.hero-sub,.hero-links'),{y:20,opacity:0,duration:.6,stagger:.09},.2)
        .from(q('.hero-art'),{clipPath:'inset(12% 12% 12% 12% round 100px)',opacity:0,duration:1.1},0);
      gsap.to(q('.reading-progress'),{scaleX:1,ease:'none',scrollTrigger:{start:0,end:'max',scrub:true}});
      if(conditions.desktop) {
        gsap.to(q('.hero-sculpture'),{y:36,rotation:-8,scale:1.08,ease:'none',scrollTrigger:{trigger:q('.hero')[0],start:'top top',end:'bottom top',scrub:1}});
        q('.project-poster').forEach(el=>gsap.from(el,{clipPath:'inset(12% 8% 12% 8% round 20px)',duration:.85,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 92%',once:true}}));
      }
    });
    return () => media.revert();
  },{scope:root});
  return <div ref={root}>{children}</div>;
}
