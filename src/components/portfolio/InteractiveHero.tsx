'use client';
import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const forms = ['Signal', 'Orbit', 'Flow'] as const;
export default function InteractiveHero() {
  const panel = useRef<HTMLDivElement>(null);
  const field = useRef<SVGGElement>(null);
  const [mode, setMode] = useState(0);
  const [active, setActive] = useState(false);
  const [replay, setReplay] = useState(0);
  useGSAP(() => {
    if (!field.current || !panel.current) return;
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const el = panel.current!;
      const art = field.current!;
      const x = gsap.quickTo(art, 'x', { duration: .65, ease: 'power3.out' });
      const y = gsap.quickTo(art, 'y', { duration: .65, ease: 'power3.out' });
      const rotation = gsap.quickTo(art, 'rotation', { duration: .9, ease: 'power3.out', transformOrigin: '50% 50%' });
      const move = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
        const rect = el.getBoundingClientRect();
        const dx = (event.clientX - rect.left) / rect.width - .5;
        const dy = (event.clientY - rect.top) / rect.height - .5;
        x(dx * 65); y(dy * 65); rotation(dx * 22);
      };
      const reset = () => { x(0); y(0); rotation(0); };
      el.addEventListener('pointermove', move);
      el.addEventListener('pointerleave', reset);
      gsap.fromTo(art, { opacity: .25, scale: .86 }, { opacity: 1, scale: 1, transformOrigin: '50% 50%', duration: .85, ease: 'power3.out' });
      return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', reset); };
    });
    return () => media.revert();
  }, { scope: panel, dependencies: [mode, replay], revertOnUpdate: true });
  useGSAP(() => {
    if (!active || !field.current) return;
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.to(field.current, { rotation: 360, duration: 35, ease: 'none', repeat: -1, transformOrigin: '50% 50%' });
    });
    return () => media.revert();
  }, { scope: panel, dependencies: [active, mode, replay], revertOnUpdate: true });
  return <div className="hero-art interactive-hero" ref={panel}>
    <div className="hero-art-top"><span>FIELD STUDY / 0{mode + 1}</span><span>INTERACTIVE FORM</span></div>
    <svg className="hero-sculpture" viewBox="0 0 640 540" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="nordic-ink" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#d8e6ff"/><stop offset=".5" stopColor="#7194ef"/><stop offset="1" stopColor="#2448c0"/></linearGradient>
        <radialGradient id="nordic-halo"><stop stopColor="#b8c7e5" stopOpacity=".5"/><stop offset="1" stopColor="#b8c7e5" stopOpacity="0"/></radialGradient>
      </defs>
      <circle cx="320" cy="270" r="240" fill="url(#nordic-halo)"/>
      <g stroke="#95a8d0" opacity=".4"><circle cx="320" cy="270" r="206" strokeDasharray="2 8"/><path d="M320 22V518M72 270H568"/></g>
      <g ref={field}>
      {Array.from({length:44},(_,i)=>{
        const t=i/43;
        if(mode===0) return <ellipse key={i} cx={320+92*Math.sin(t*Math.PI*2)} cy={270+132*Math.cos(t*Math.PI*2)} rx={106} ry={39+20*Math.sin(t*Math.PI)} transform={`rotate(${t*180} ${320+92*Math.sin(t*Math.PI*2)} ${270+132*Math.cos(t*Math.PI*2)})`} stroke="url(#nordic-ink)" strokeWidth="1.5"/>;
        if(mode===1) return <ellipse key={i} cx="320" cy="270" rx={95+t*88} ry={184-t*72} transform={`rotate(${i*4.1} 320 270)`} stroke="url(#nordic-ink)" strokeWidth="1.4"/>;
        return <path key={i} d={`M90 ${120+i*7} C 220 ${-20+i*9}, 360 ${470-i*6}, 550 ${130+i*7}`} stroke="url(#nordic-ink)" strokeWidth="1.6" opacity={.4+t*.6}/>;
      })}
      <circle cx="320" cy="270" r="7" fill="#e8ab58"/>
      </g>
      <circle cx="510" cy="105" r="9" fill="#e8ab58"/>
    </svg>
    <div className="hero-art-controls">
      <div role="group" aria-label="Choose artwork form">{forms.map((form,i)=><button key={form} type="button" aria-pressed={mode===i} onClick={()=>setMode(i)}>{form}</button>)}</div>
      <button type="button" aria-pressed={active} onClick={()=>{setActive(!active);setReplay(n=>n+1)}}>{active?'Pause':'Play'}</button>
    </div>
    <p className="hero-art-hint">Move your pointer or choose a form to explore.</p>
  </div>;
}
