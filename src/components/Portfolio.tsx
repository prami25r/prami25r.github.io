'use client';

import { useState } from "react";
import ArchitectureExplorer from "./portfolio/ArchitectureExplorer";
import ContributionTimeline from "./portfolio/ContributionTimeline";
import {
  ArrowDownRight, ArrowUpRight, Github, Mail, Menu, X, Sun, Moon,
  Activity, Layers3, Database, Smartphone, Workflow,
  Search, ShieldCheck, ChevronDown, ExternalLink
} from "lucide-react";

const github = "https://github.com/prami25r";
const projects = [
  {
    number: "01", type: "SYSTEMS PROJECT", title: "Route Console",
    description: "A full-stack route and geofencing planner exploring optimization, real-time location updates and event transitions.",
    stack: "Next.js · Express · TypeScript · MongoDB · Socket.IO",
    href: "https://github.com/prami25r/route-planner",
    note: "Repository README describes nearest-neighbour route construction, 2-opt refinement, live socket updates and geofence enter/exit events."
  },
  {
    number: "02", type: "ENGINEERING EXPLORATION", title: "Real-time collaboration",
    description: "A project to examine the coordination problems behind shared application state and live collaboration.",
    stack: "Repository details to be verified",
    href: "https://github.com/prami25r/Real-Time-Collaborative-App",
    note: "Project link included as a candidate for a deeper technical write-up after implementation review."
  },
  {
    number: "03", type: "AI & DATA", title: "AWS GenAI DB Modernizer",
    description: "An exploration at the intersection of generative AI, database modernization and cloud engineering.",
    stack: "AWS · GenAI · Database modernization",
    href: "https://github.com/prami25r/sample-aws-genai-db-modernizer",
    note: "The repository needs a code-level review before specific architecture or outcomes are described."
  }
];

const cases = [
  {
    id: "00", tag: "ORDER FLOW / VALIDATION", title: "Keeping preorder selection consistent",
    problem: "A customer selecting a future order slot needs the selection to stay consistent across listing, menu and basket, without a discovery filter silently changing the order.",
    investigation: "Trace the selected slot, store identity and ASAP or preorder mode across screen transitions. Separate the listing filter from the basket's actual order state.",
    engineering: "Treat the selected order slot as a state invariant; validate available slots and distinguish user selection from initial defaults. Check store changes and closed-store edge cases.",
    learning: "State ownership is a product decision: a discovery preference must not overwrite a customer's order intent.",
    status: "Based on described Foodhub preorder work; no internal source, architecture or measured impact disclosed."
  },
  {
    id: "01", tag: "PRODUCT DISCOVERY", title: "Making takeaway discovery more useful",
    problem: "Customers need to narrow a large set of takeaway options without turning discovery into work.",
    investigation: "Consider the interaction between available filters, sort order, selected filter state and the listing data returned to the interface.",
    engineering: "A filter-chip interaction and sorting logic need predictable state transitions, clear empty states and consistent results when users change criteria.",
    learning: "A discovery feature is not just a control on a page. It is a small product system whose correctness affects how quickly a customer finds an option.",
    status: "Based on described Foodhub work; implementation details and measured impact intentionally not invented."
  },
  {
    id: "02", tag: "CROSS-PLATFORM DEBUGGING", title: "When the same layout behaves differently",
    problem: "A visual issue can appear on a subset of devices while looking correct on others.",
    investigation: "Compare device dimensions, image aspect ratios, resize modes, parent constraints and native rendering behaviour across Android, iOS and mobile web.",
    engineering: "Trace the component path, isolate the smallest reproducible layout, then validate changes on representative device classes rather than relying on one simulator.",
    learning: "Cross-platform reliability requires separating application logic from platform-specific rendering behaviour.",
    status: "Based on described native debugging experience; exact root cause and production metrics require confirmation."
  },
  {
    id: "03", tag: "PRODUCT ANALYTICS", title: "Following the customer journey",
    problem: "A conversion drop-off is a symptom, not an explanation.",
    investigation: "Use funnel stages to examine movement from entry to takeaway listing, menu, basket and order. Look for where behaviour changes rather than assuming the last screen is responsible.",
    engineering: "Combine event instrumentation with product context. Validate event meaning, identity, timing and the consistency of funnel definitions before drawing conclusions.",
    learning: "Analytics becomes useful when it changes the next engineering question.",
    status: "Based on described MoEngage analysis; no conversion lift or numerical result claimed."
  },
  {
    id: "04", tag: "API & DATA VALIDATION", title: "Tracing unexpected UI behaviour to its data",
    problem: "A UI state can look broken even when the rendering code is behaving exactly as written.",
    investigation: "Inspect the request, response shape, optional fields, key mapping and the transformation between API data and component props.",
    engineering: "Validate assumptions at boundaries, make missing or malformed data visible, and trace the value through the application before changing presentation logic.",
    learning: "Debugging across layers avoids patching symptoms in the component that happens to display them.",
    status: "Based on described API and offer-banner debugging; implementation specifics to be added after review."
  }
];

function SectionLabel({ n, children }: { n: string; children: React.ReactNode }) {
  return <div className="section-label"><span>{n}</span><span>{children}</span></div>;
}

function FlowDiagram() {
  const [active, setActive] = useState(0);
  const nodes = [
    { name: "Client", detail: "User action, local state and input validation", icon: Smartphone },
    { name: "API", detail: "Authentication, request validation and business rules", icon: Workflow },
    { name: "Service", detail: "Domain logic, orchestration and side effects", icon: Layers3 },
    { name: "Database", detail: "Constraints, persistence and query patterns", icon: Database }
  ];
  return <div className="diagram">
    <div className="diagram-top"><span>REQUEST LIFECYCLE / INTERACTIVE MODEL</span><span>SELECT A LAYER ↘</span></div>
    <div className="flow-nodes">
      {nodes.map((node, i) => {
        const Icon = node.icon;
        return <div className="flow-wrap" key={node.name}>
          <button className={`flow-node ${active === i ? "selected" : ""}`} onClick={() => setActive(i)} aria-pressed={active === i}>
            <Icon size={17}/><span>{node.name}</span><small>0{i + 1}</small>
          </button>
          {i < nodes.length - 1 && <span className="flow-arrow">→</span>}
        </div>;
      })}
    </div>
    <div className="diagram-detail"><span className="detail-index">0{active + 1}</span><div><strong>{nodes[active].name}</strong><p>{nodes[active].detail}</p></div><span className="detail-hint">Explore the boundary, not just the box.</span></div>
    <p className="diagram-caption">Conceptual model for discussion — not a diagram of Foodhub’s proprietary architecture.</p>
  </div>;
}

export default function Portfolio() {
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [expanded, setExpanded] = useState("00");
  const [copied, setCopied] = useState(false);
  const themeClass = dark ? "theme-dark" : "theme-light";
  const nav = ["Experience", "Investigations", "Systems", "Selected work", "Contact"];
  const closeMenu = () => setMenuOpen(false);

  return <main className={themeClass}>
    <a href="#experience" className="skip-link">Skip to experience</a><div className="reading-progress" aria-hidden="true"/>
    <header className="site-header">
      <a href="#top" className="wordmark" aria-label="Pramithi home">pramithi<span>.</span></a>
      <nav className="desktop-nav" aria-label="Main navigation">
        {nav.map(item => <a key={item} href={`#${item.toLowerCase().replaceAll(" ", "-")}`}>{item}</a>)}
      </nav>
      <div className="header-actions">
        <button className="icon-button" onClick={() => setDark(!dark)} aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}>{dark ? <Sun size={17}/> : <Moon size={17}/>}</button>
        <a className="availability" href="#contact"><span/> OPEN TO CONVERSATIONS</a>
        <button className="icon-button mobile-menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}>{menuOpen ? <X/> : <Menu/>}</button>
      </div>
    </header>
    {menuOpen && <nav className="mobile-nav">{nav.map(item => <a onClick={closeMenu} key={item} href={`#${item.toLowerCase().replaceAll(" ", "-")}`}>{item}</a>)}</nav>}

    <section className="hero page-wrap" id="top">
      <div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-line"/> PRAMITHI / SOFTWARE ENGINEER · PRODUCT MINDED</div>
        <h1><span>Pramithi<span className="name-dot">.</span></span></h1><h2 className="hero-statement">I look beneath<br/>the interface.</h2>
        <p className="hero-intro">I’m Pramithi — a software engineer interested in how products behave, how systems connect, and why things break in production.</p>
        <p className="hero-sub">I build with strong frontend foundations, investigate across application layers, and keep moving deeper into backend and systems engineering.</p>
        <div className="hero-links">
          <a className="button-primary" href="#investigations">Explore my thinking <ArrowDownRight size={16}/></a>
          <a className="text-link" href={github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15}/></a>
        </div>
      </div>
      <div className="hero-art" aria-hidden="true">
        <svg className="hero-sculpture" viewBox="0 0 720 700" fill="none">
          <defs>
            <linearGradient id="ribbon" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#ffdbff"/><stop offset=".32" stopColor="#a698ff"/><stop offset=".62" stopColor="#4930d4"/><stop offset="1" stopColor="#160c68"/></linearGradient>
            <radialGradient id="orb-light"><stop stopColor="#ffbded"/><stop offset=".55" stopColor="#7860ff"/><stop offset="1" stopColor="#302193"/></radialGradient>
          </defs>
          <g className="sculpture-rings">
            {Array.from({length:54},(_,i)=>{const t=i/53;const x=360+155*Math.sin(t*Math.PI*2),y=110+475*t;return <ellipse key={i} cx={x} cy={y} rx={130+45*Math.sin(t*Math.PI)} ry={44+18*Math.cos(t*Math.PI*2)} transform={`rotate(${-38+76*t} ${x} ${y})`} fill="url(#ribbon)" stroke="#d7cbff" strokeWidth=".75"/>;})}
          </g>
          <circle cx="533" cy="141" r="58" fill="url(#orb-light)"/>
          <circle cx="126" cy="512" r="23" fill="#ff713d"/>
          <path d="M64 85H130M97 52V118M600 550H664M632 518V582" stroke="#f4eaff" strokeWidth="2"/>
        </svg>
        <div className="art-index">01 / FORM IN MOTION</div>
      </div>
      <div className="hero-foot"><span>BASED IN INDIA</span><span>BUILDING · INVESTIGATING · LEARNING</span><span>SCROLL TO EXPLORE ↓</span></div>
    </section>

    <section className="intro-strip">
      <div className="page-wrap strip-inner"><span className="strip-mark">“</span><p>Good engineering starts when you stop asking only <em>what should I build?</em> and start asking <em>what is actually happening?</em></p><span className="strip-index">A WORKING PHILOSOPHY / 001</span></div>
    </section>

    <section className="section page-wrap" id="experience">
      <SectionLabel n="01">PRODUCTION EXPERIENCE</SectionLabel>
      <div className="experience-grid">
        <div><p className="overline">MAY 2026 — PRESENT · PRODUCT ENGINEERING</p><h2>Working close<br/>to the <em>customer.</em></h2></div>
        <div className="experience-body">
          <div className="company-line"><strong>Foodhub</strong><span>Software engineering · Food ordering platform</span></div>
          <p>Working on a live product where customer journeys, application behaviour and operational correctness meet. My work spans React Native, TypeScript and Next.js, with investigations that reach beyond the component layer.</p>
          <div className="work-tags"><span>React Native</span><span>TypeScript</span><span>Next.js</span><span>Android Studio</span><span>Xcode</span><span>MoEngage</span></div>
          <div className="experience-points">
            <div><span>01</span><p><strong>Discovery experiences</strong> — sorting, filtering and customer-facing takeaway listings.</p></div>
            <div><span>02</span><p><strong>Order journeys</strong> — preorder flows, validation and customer-facing edge cases.</p></div>
            <div><span>03</span><p><strong>Observability & insight</strong> — event instrumentation and funnel analysis to investigate drop-offs.</p></div>
            <div><span>04</span><p><strong>Production debugging</strong> — tracing UI behaviour through API data, device rendering and platform differences.</p></div>
          </div>
          <p className="fine-print">Experience summary based on work described by Pramithi. Internal implementation details, confidential data and unverified impact metrics are intentionally excluded.</p>
        </div>
      </div>
    </section>

    <section className="section section-alt" id="investigations">
      <div className="page-wrap">
        <SectionLabel n="02">ENGINEERING INVESTIGATIONS</SectionLabel>
        <div className="section-heading-row"><h2>Follow the problem.<br/><em>Find the system.</em></h2><p>Real-world engineering is rarely a straight line from ticket to code. These are investigation narratives built from the work and context shared so far.</p></div>
        <div className="case-list">
          {cases.map(item => <article className={`case-item ${expanded === item.id ? "is-open" : ""}`} key={item.id}>
            <button className="case-trigger" onClick={() => setExpanded(expanded === item.id ? "" : item.id)} aria-expanded={expanded === item.id}>
              <span className="case-number">{item.id}</span><span className="case-title-wrap"><small>{item.tag}</small><strong>{item.title}</strong></span><ChevronDown className="case-chevron" size={19}/>
            </button>
            {expanded === item.id && <div className="case-content">
              <div><small>THE PROBLEM</small><p>{item.problem}</p></div>
              <div><small>HOW TO INVESTIGATE</small><p>{item.investigation}</p></div>
              <div><small>ENGINEERING CONSIDERATIONS</small><p>{item.engineering}</p></div>
              <div><small>WHAT IT DEMONSTRATES</small><p>{item.learning}</p></div>
              <div className="case-status"><ShieldCheck size={14}/>{item.status}</div>
            </div>}
          </article>)}
        </div>
      </div>
    </section>

    <section className="section page-wrap" id="systems">
      <SectionLabel n="03">SYSTEMS NOTEBOOK</SectionLabel>
      <div className="section-heading-row"><h2>How I think about <em>systems.</em></h2><p>A useful mental model is not a collection of boxes. It is understanding what crosses each boundary, what can fail, and who owns the invariant.</p></div>
      <FlowDiagram/>
      <ArchitectureExplorer/>
      <div className="systems-grid">
        <div><span>01 / API DESIGN</span><h3>Contracts before components.</h3><p>Define inputs, outputs, errors, authorization and compatibility expectations before a client depends on a response shape.</p></div>
        <div><span>02 / DATA MODELLING</span><h3>Model the invariant.</h3><p>Choose entities and relationships around real product rules. Consider uniqueness, consistency, query patterns and lifecycle.</p></div>
        <div><span>03 / RELIABILITY</span><h3>Make failure observable.</h3><p>Logs, metrics and traces answer different questions. Instrument the journey so a failure can be located, not merely noticed.</p></div>
        <div><span>04 / DISTRIBUTED SYSTEMS</span><h3>Assume the network is imperfect.</h3><p>Retries, timeouts, duplicate events and partial failure shape system behaviour. Idempotency and clear ownership matter.</p></div>
      </div>
      <p className="fine-print">These are engineering explorations and learning notes, not claims that every pattern listed has been implemented in Foodhub production systems.</p>
    </section>

    <section className="section native-section">
      <div className="page-wrap native-grid">
        <div><SectionLabel n="04">NATIVE ENGINEERING LAB</SectionLabel><h2>Not everything<br/>happens in the <em>browser.</em></h2><p className="native-lead">A cross-platform interface is also a negotiation with device constraints, native rendering and platform behaviour.</p><a className="text-link" href="#contact">Discuss an investigation <ArrowUpRight size={15}/></a></div>
        <div className="native-stack">
          <div className="native-row"><Smartphone/><div><strong>Android Studio</strong><p>Device reproduction, emulator checks and platform-specific behaviour.</p></div><span>01</span></div>
          <div className="native-row"><Layers3/><div><strong>Xcode · iOS</strong><p>Simulator and device debugging, layout differences and compatibility checks.</p></div><span>02</span></div>
          <div className="native-row"><Activity/><div><strong>React Native</strong><p>Understanding the boundary between JavaScript-driven UI and native platform behaviour.</p></div><span>03</span></div>
          <div className="native-row"><Search/><div><strong>Reproduction first</strong><p>Reduce a device-specific issue to a repeatable case before choosing a fix.</p></div><span>04</span></div>
        </div>
      </div>
    </section>

    <section className="section page-wrap product-section">
      <SectionLabel n="05">PRODUCT THINKING</SectionLabel>
      <div className="product-quote"><span>THE QUESTION I COME BACK TO</span><h2>What does this change<br/>for the <em>person using it?</em></h2></div>
      <div className="product-grid">
        <div><span>01</span><h3>Friction is a signal.</h3><p>Repeated taps, abandoned flows and confusing states are clues. The job is to understand the reason, not just add another UI state.</p></div>
        <div><span>02</span><h3>Metrics need context.</h3><p>A funnel shows where behaviour changes. Product context and event quality help explain why it might be changing.</p></div>
        <div><span>03</span><h3>Trade-offs are product decisions.</h3><p>Performance, correctness, maintainability and delivery time all affect the experience. The right balance depends on the user and the risk.</p></div>
      </div>
    </section>

    <section className="section section-alt" id="selected-work">
      <div className="page-wrap">
        <SectionLabel n="06">SELECTED WORK & OPEN SOURCE</SectionLabel>
        <div className="section-heading-row"><h2>Work worth<br/><em>looking into.</em></h2><p>Explore selected projects and verified contributions spanning AI infrastructure, backend reliability and developer tooling.</p></div>
        <div className="project-grid">
          {projects.map(p => <article className="project-card" key={p.number}>
            <div className="project-card-top"><span>{p.type}</span><span>{p.number}</span></div><div className={"project-poster poster-"+p.number} aria-hidden="true"><span>{p.number === "01" ? "↗" : p.number === "02" ? "✳" : "◎"}</span><small>{p.number} / FIELD NOTES</small></div>
            <h3>{p.title}</h3><p>{p.description}</p><div className="project-stack">{p.stack}</div>
            <p className="project-note">{p.note}</p>
            <a href={p.href} target="_blank" rel="noreferrer">Inspect repository <ArrowUpRight size={15}/></a>
          </article>)}
        </div>
        <ContributionTimeline/>
        <div className="github-band"><Github size={22}/><div><strong>More code, issues and discussions</strong><p>Explore the public GitHub profile and contribution history.</p></div><a href={github} target="_blank" rel="noreferrer">Open GitHub <ExternalLink size={14}/></a></div>
      </div>
    </section>

    <section className="section contact-section page-wrap" id="contact">
      <SectionLabel n="07">CONTACT / NEXT CONVERSATION</SectionLabel>
     <h2>Let&apos;s talk about<br/><em>the hard parts.</em></h2>
      <p className="contact-copy">I’m interested in product engineering, backend systems, AI-powered products and teams that care about understanding problems properly.</p>
      <div className="contact-actions">
        <a className="button-primary" href={github} target="_blank" rel="noreferrer"><Github size={17}/> Find me on GitHub <ArrowUpRight size={15}/></a>
        <button className="text-link copy-button" onClick={async () => { await navigator.clipboard.writeText("https://github.com/prami25r"); setCopied(true); }}><Mail size={16}/>{copied ? "GitHub link copied" : "Copy GitHub link"}</button>
      </div>
      <p className="fine-print">Email and resume will be added when provided. No placeholder contact details are published.</p>
    </section>

    <footer className="site-footer page-wrap"><a href="#top" className="wordmark">pramithi<span>.</span></a><span>BUILT WITH CURIOSITY · {new Date().getFullYear()}</span><a href={github} target="_blank" rel="noreferrer">GITHUB <ArrowUpRight size={13}/></a></footer>
  </main>;
}
