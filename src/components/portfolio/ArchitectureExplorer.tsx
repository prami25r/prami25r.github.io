'use client';

import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const layers = [
  ['Client', 'React Native / Next.js', 'Capture an order request and communicate pending, success or failure states.'],
  ['API', 'Request contract', 'Validate input and authentication at the boundary. Never trust client data alone.'],
  ['Domain', 'Business rules', 'Check availability, enforce invariants and reject invalid orders before persistence.'],
  ['Data', 'Persistence', 'Commit a valid operation atomically; use an idempotency key to prevent duplicate writes.'],
  ['Signals', 'Observability', 'Record the outcome and correlate signals without exposing sensitive customer data.'],
] as const;

export default function ArchitectureExplorer() {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [valid, setValid] = useState(true);
  const [run, setRun] = useState(0);
  const [status, setStatus] = useState('Choose a layer or run a simulated request.');
  useGSAP(() => {
    if (!run) return;
    const q = gsap.utils.selector(root);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const path = q('.request-line')[0];
    const dot = q('.request-dot')[0];
    const steps = valid ? [0, 1, 2, 3, 4] : [0, 1];
    const result = valid ? '201 Created · Valid request persisted (simulated).' : '400 Bad Request · Validation rejected the request; no write performed.';
    if (reduced) {
      setActive(steps[steps.length - 1]);
      setStatus(result);
      gsap.set(dot, { x: steps[steps.length - 1] * 140 });
      gsap.set(path, { strokeDashoffset: 560 - steps[steps.length - 1] * 140 });
      return;
    }
    const tl = gsap.timeline({ onComplete: () => setStatus(result) });
    gsap.set(dot, { x: 0 });
    gsap.set(path, { strokeDasharray: 560, strokeDashoffset: 560 });
    steps.forEach((step) => {
      tl.call(() => { setActive(step); setStatus('Processing: ' + layers[step][0]); })
        .to(dot, { x: step * 140, duration: step ? 0.38 : 0.12, ease: 'power2.inOut' })
        .to(path, { strokeDashoffset: 560 - step * 140, duration: 0.18 }, '<');
    });
    return () => { tl.kill(); };
  }, { scope: root, dependencies: [run, valid], revertOnUpdate: true });

  return <div ref={root} className="system-story">
    <p className="overline">UNDER THE HOOD / EDUCATIONAL SIMULATION</p>
    <h3>Follow a request across its boundaries.</h3>
    <p className="system-description">This conceptual order lifecycle is not Foodhub’s production architecture. Explore the layers or compare a successful request with invalid input.</p>
    <div className="request-rail" aria-hidden="true">
      <svg viewBox="0 0 600 54" role="presentation">
        <path d="M20 27H580" stroke="var(--line)" strokeWidth="2" fill="none"/>
        <path className="request-line" d="M20 27H580" stroke="var(--accent)" strokeWidth="2" fill="none" strokeDasharray="560" strokeDashoffset="560"/>
        {layers.map((layer, i) => <circle key={layer[0]} cx={20 + i * 140} cy="27" r="5" fill="var(--panel)" stroke="var(--accent)"/>)}
        <circle className="request-dot" cx="20" cy="27" r="7" fill="var(--accent)"/>
      </svg>
    </div>
    <div className="architecture-layers">
      {layers.map((layer, i) => <button key={layer[0]} type="button" aria-pressed={active === i} onClick={() => { setRun(0); setActive(i); setStatus('Exploring: ' + layer[0]); }}>
        <small>0{i + 1}</small><strong>{layer[0]}</strong><span>{layer[1]}</span>
      </button>)}
    </div>
    <div className="architecture-detail"><strong>{layers[active][0]}</strong><p>{layers[active][2]}</p></div>
    <div className="simulation-actions">
      <button type="button" className="button-primary" onClick={() => { setValid(true); setRun(n => n + 1); }}>Send valid request</button>
      <button type="button" className="simulation-secondary" onClick={() => { setValid(false); setRun(n => n + 1); }}>Test invalid input</button>
    </div>
    <p className="simulation-status" role="status">{status}</p>
  </div>;
}
