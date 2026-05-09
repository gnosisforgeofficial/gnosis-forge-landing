/* global React, PhoneHero, PhoneCuration, PhonePayLater, PhoneMentor, IOSDevice */
const { useState, useEffect, useRef } = React;

// Tweakable defaults — host rewrites this block on disk
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#B5FF6E",
  "background": "grid",
  "phoneTheme": "dark",
  "heroLayout": "split",
  "showStats": true,
  "showQuotes": true
}/*EDITMODE-END*/;

// ─── PHONE WRAPPER ──────────────────────────────────────────
function PhoneFrame({ children, scale = 0.92 }) {
  const w = 360, h = 740;
  return (
    <div style={{
      width: w * scale, height: h * scale,
      position: 'relative', zIndex: 2,
    }}>
      <div style={{
        transform: `scale(${scale})`, transformOrigin: 'top left',
        width: w, height: h, position: 'absolute', top: 0, left: 0,
      }}>
        <IOSDevice width={w} height={h} dark>
          {children}
        </IOSDevice>
      </div>
    </div>
  );
}

// ─── NAV ────────────────────────────────────────────────────
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <nav className="gf-nav" style={{
      background: scrolled ? 'rgba(5,5,7,0.85)' : 'rgba(5,5,7,0.4)',
    }}>
      <a href="#" className="gf-nav__brand">
        <img src="assets/logo-neon-green.png" alt="Gnosis Forge" />
      </a>
      <div className="gf-nav__links">
        <a href="#curation">Curation</a>
        <a href="#fees">Pay-later</a>
        <a href="#mentors">Mentors</a>
        <a href="#projects">Projects</a>
        <a href="#manifesto">Manifesto</a>
      </div>
      <div className="gf-nav__cta">
        <a href="#" className="gf-btn gf-btn--ghost-light">Sign in</a>
        <a href="#" className="gf-btn gf-btn--primary">Ignite a project →</a>
      </div>
    </nav>
  );
}

// ─── HERO ───────────────────────────────────────────────────
function Hero() {
  return (
    <section className="gf-hero">
      <div className="gf-hero__halo" />
      <div className="gf-hero__grid" />
      <div className="gf-hero__inner">
        <div>
          <div className="gf-hero__badge">
            <span className="gf-hero__badge-dot" />
            COHORT 03 · APPLICATIONS CLOSE IN 11 DAYS
          </div>
          <h1 className="gf-hero__title">
            Forge what was<br/>
            <em>unimaginable</em><br/>
            yesterday.
          </h1>
          <p className="gf-hero__lead">
            The crowdfunding platform for revolutionary ideas only &mdash;
            backed by people who came to fund the future, not another phone case.
          </p>
          <div className="gf-hero__ctas">
            <a className="gf-btn gf-btn--primary gf-btn--xl" href="#">Ignite a project &rarr;</a>
            <a className="gf-btn gf-btn--ghost gf-btn--xl" href="#">Browse the forge</a>
          </div>
          <div className="gf-hero__note">
            <span><span style={{display:'inline-block',width:6,height:6,borderRadius:'50%',background:'var(--neon-green)',boxShadow:'0 0 8px var(--neon-green)',marginRight:8}}/>$0 to submit</span>
            <span>&middot; Pay only when you raise</span>
            <span>&middot; Mentor included</span>
          </div>
          <LiveTicker />
        </div>
        <div className="gf-hero__phone">
          <PhoneFrame scale={1.0}>
            <PhoneHero />
          </PhoneFrame>
        </div>
      </div>
    </section>
  );
}

function LiveTicker() {
  const events = [
    { icon: '⌁', txt: 'Aether Loop crossed $910K · 4 min ago', col: 'var(--neon-green)' },
    { icon: '◎', txt: 'CRISPR Coral · accepted into Cohort 03 · 7 min ago', col: 'var(--neon-purple-bright)' },
    { icon: '↗', txt: 'Quantum Battery 2.0 added 142 backers · 12 min ago', col: 'var(--neon-green)' },
    { icon: '●', txt: 'Nanosat Mesh · live from MIT Media Lab · 18 min ago', col: 'var(--neon-cyan)' },
    { icon: '⌁', txt: 'Aurora Reactor · 91% to goal · 23 min ago', col: 'var(--neon-yellow)' },
  ];
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI(v => (v + 1) % events.length), 2800);
    return () => clearInterval(id);
  }, []);
  const e = events[i];
  return (
    <div className="gf-livefeed">
      <span className="gf-livefeed__lbl">// LIVE FROM THE FORGE</span>
      <span className="gf-livefeed__row" key={i}>
        <span className="gf-livefeed__glyph" style={{ color: e.col, textShadow: `0 0 10px ${e.col}` }}>{e.icon}</span>
        <span>{e.txt}</span>
      </span>
    </div>
  );
}

// ─── MANIFESTO TICKER ───────────────────────────────────────
function ManifestoTicker() {
  const phrases = [
    'FORGE THE UNIMAGINABLE',
    'FUND THE FUTURE',
    'IGNITE THE NEXT RENAISSANCE',
    'REVOLUTION, NOT ITERATION',
    'PAY ZERO UNTIL YOU RAISE',
    'BUILT FOR BREAKTHROUGHS',
  ];
  // Repeat for seamless marquee
  const reel = [...phrases, ...phrases, ...phrases];
  return (
    <div className="gf-ticker" aria-hidden>
      <div className="gf-ticker__track">
        {reel.map((p, i) => (
          <React.Fragment key={i}>
            <span className="gf-ticker__item">{p}</span>
            <span className="gf-ticker__sep">⌁</span>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

// ─── SECTION DIVIDER ────────────────────────────────────────
// A horizontal rule with a numbered label + corner ticks. Creates
// visual rhythm between major sections.
function Divider({ index, label, align = 'left', accent }) {
  const cls = `gf-divider gf-divider--${align}` + (accent ? ` gf-divider--${accent}` : '');
  return (
    <div className={cls} aria-hidden>
      <span className="gf-divider__corner gf-divider__corner--l" />
      <span className="gf-divider__rule" />
      <span className="gf-divider__chip">
        <span className="gf-divider__idx">§ {index}</span>
        <span className="gf-divider__lbl">{label}</span>
      </span>
      <span className="gf-divider__rule" />
      <span className="gf-divider__corner gf-divider__corner--r" />
    </div>
  );
}

// ─── FEATURE BLOCK ──────────────────────────────────────────
function Feature({ eyebrow, eyebrowColor, title, lead, bullets, link, reverse, accent, children, id }) {
  const accentClass = accent === 'purple' ? 'gf-feature--purple' : accent === 'cyan' ? 'gf-feature--cyan' : '';
  return (
    <section className={`gf-feature ${reverse ? 'gf-feature--reverse' : ''} ${accentClass}`} id={id}>
      <div className="gf-feature__copy">
        <div className={`gf-eyebrow ${eyebrowColor === 'purple' ? 'gf-eyebrow--purple' : ''}`}>
          <span className="dot" />{eyebrow}
        </div>
        <h2 className="gf-feature__title">{title}</h2>
        <p className="gf-feature__lead">{lead}</p>
        {bullets && (
          <ul className="gf-feature__bullets">
            {bullets.map((b, i) => <li key={i}>{b}</li>)}
          </ul>
        )}
        <a href="#" className="gf-feature__link">{link} →</a>
      </div>
      <div className="gf-feature__media">
        <div className="gf-feature__media-halo" />
        <div style={{ position: 'relative', zIndex: 2 }}>
          {children}
        </div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <div className="gf-features gf-container">
      <Feature
        id="curation"
        eyebrow="ONLY THE REVOLUTIONARY"
        title={<>A curation committee, <em>not a free-for-all.</em></>}
        lead="Every submission is reviewed for novelty and viability before it's listed. No phone cases. No iterations of iterations. Only ideas that move the needle."
        bullets={[
          'Reviewed within 7 days by domain experts',
          '~3% acceptance rate — quality over quantity',
          'Backers come knowing every project earned its place',
        ]}
        link="See the criteria"
      >
        <PhoneFrame><PhoneCuration /></PhoneFrame>
      </Feature>

      <Feature
        id="fees"
        reverse
        accent="purple"
        eyebrow="PAY-LATER FEE MODEL"
        eyebrowColor="purple"
        title={<>Zero upfront. <em className="purple">We earn only when you do.</em></>}
        lead="Submission, listing, and mentorship are free. We collect a platform fee from successful raises only — aligning our success with yours, not the other way around."
        bullets={[
          '$0 to submit, $0 to list, $0 if you don\'t hit goal',
          '8% platform fee on successful raises (industry avg: 12-15%)',
          'No mentorship or coaching upcharges',
        ]}
        link="See the fee breakdown"
      >
        <PhoneFrame><PhonePayLater /></PhoneFrame>
      </Feature>

      <Feature
        id="mentors"
        eyebrow="EMBEDDED MENTORSHIP"
        title={<>You won't build it <em>alone.</em></>}
        lead="Every accepted project is paired with a vetted mentor in their domain. They review your prototype, leave technical notes, sharpen your raise narrative, and stay with you through launch."
        bullets={[
          'Hardware, biotech, energy, space, robotics, materials',
          'Mentors include 2× founders, lab directors, and ex-operators',
          'Premium tier unlocks deeper coaching + network intros',
        ]}
        link="Meet the mentors"
      >
        <PhoneFrame><PhoneMentor /></PhoneFrame>
      </Feature>
    </div>
  );
}

// ─── CATEGORIES ─────────────────────────────────────────────
function Categories() {
  const cats = [
    { name: 'HARDWARE', count: 142, icon: <CatIcon shape="cube" /> },
    { name: 'BIOTECH', count: 86, icon: <CatIcon shape="helix" /> },
    { name: 'ENERGY',   count: 71, icon: <CatIcon shape="bolt" /> },
    { name: 'SPACE',    count: 38, icon: <CatIcon shape="orbit" /> },
    { name: 'ROBOTICS', count: 64, icon: <CatIcon shape="robot" /> },
    { name: 'MATERIALS', count: 52, icon: <CatIcon shape="hex" /> },
    { name: 'AI / ML',  count: 47, icon: <CatIcon shape="brain" /> },
    { name: 'CLIMATE',  count: 33, icon: <CatIcon shape="leaf" /> },
  ];
  return (
    <section className="gf-cats" id="projects">
      <div className="gf-container">
        <div className="gf-cats__head">
          <div className="gf-eyebrow"><span className="dot" />THE FORGE FLOOR</div>
          <h2 className="gf-cats__title">Built for breakthroughs.<br/>Not phone cases.</h2>
          <p className="gf-cats__lead">
            We curate across the categories where revolution actually happens — and politely send the gadget feed elsewhere.
          </p>
        </div>
        <div className="gf-cats__grid">
          {cats.map(c => (
            <div className="gf-cat" key={c.name}>
              <div className="gf-cat__icon">{c.icon}</div>
              <div className="gf-cat__name">{c.name}</div>
              <div className="gf-cat__count"><b>{c.count}</b> active projects</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CatIcon({ shape }) {
  const s = { width: 32, height: 32, stroke: 'currentColor', fill: 'none', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' };
  if (shape === 'cube') return <svg {...s} viewBox="0 0 24 24"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="M12 3v18M4 7.5l8 4.5 8-4.5"/></svg>;
  if (shape === 'helix') return <svg {...s} viewBox="0 0 24 24"><path d="M6 3c4 4 8 4 12 0M6 9c4 4 8 4 12 0M6 15c4 4 8 4 12 0M6 21c4 4 8 4 12 0"/></svg>;
  if (shape === 'bolt') return <svg {...s} viewBox="0 0 24 24"><path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/></svg>;
  if (shape === 'orbit') return <svg {...s} viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(30 12 12)"/></svg>;
  if (shape === 'robot') return <svg {...s} viewBox="0 0 24 24"><rect x="5" y="7" width="14" height="12" rx="2"/><circle cx="9" cy="13" r="1.2"/><circle cx="15" cy="13" r="1.2"/><path d="M12 3v4M9 21h6"/></svg>;
  if (shape === 'hex') return <svg {...s} viewBox="0 0 24 24"><path d="M12 2l8.5 5v10L12 22 3.5 17V7L12 2z"/><path d="M12 8.5l4.5 2.5v3L12 16.5l-4.5-2.5v-3L12 8.5z"/></svg>;
  if (shape === 'brain') return <svg {...s} viewBox="0 0 24 24"><path d="M9 4a3 3 0 00-3 3v1a3 3 0 00-2 5.7A3 3 0 006 18a3 3 0 003 3V4zM15 4a3 3 0 013 3v1a3 3 0 012 5.7 3 3 0 01-2 4.3 3 3 0 01-3 3V4z"/></svg>;
  if (shape === 'leaf') return <svg {...s} viewBox="0 0 24 24"><path d="M21 3c-9 0-15 5-15 12 0 4 3 6 6 6 7 0 12-6 12-15 0-1-1-3-3-3zM3 21c4-8 8-12 16-15"/></svg>;
  return null;
}

// ─── STATS BAND ─────────────────────────────────────────────
function Stats() {
  return (
    <section className="gf-stats">
      <div className="gf-container gf-stats__head">
        <div className="gf-eyebrow"><span className="dot" />THE ADDRESSABLE FUTURE</div>
        <h2 className="gf-stats__title">A <em>$150B+</em> opportunity, sitting on a market that doesn&rsquo;t exist yet.</h2>
        <p className="gf-stats__lead">The invention economy is a category Gnosis Forge is building &mdash; spanning crowdfunding, creator infrastructure, and AI-assisted product development. Independent research bands the addressable surface as follows.</p>
      </div>
      <div className="gf-stats__grid">
        <div className="gf-stat">
          <div className="gf-stat__num">$150B+</div>
          <div className="gf-stat__lbl">Creator Economy Infra<br/>(US + Tier-1 markets)</div>
        </div>
        <div className="gf-stat">
          <div className="gf-stat__num purple">$15B+</div>
          <div className="gf-stat__lbl">Crowdfunding Platform Mkt<br/>(US + Tier-1 markets)</div>
        </div>
        <div className="gf-stat">
          <div className="gf-stat__num yellow">$32B+</div>
          <div className="gf-stat__lbl">Creator Economy Infra<br/>(US standalone)</div>
        </div>
        <div className="gf-stat">
          <div className="gf-stat__num">$10B+</div>
          <div className="gf-stat__lbl">AI Creator &amp; Innovation Tools<br/>(emerging, US)</div>
        </div>
      </div>
      <div className="gf-stats__foot">
        Sources: Grand View Research · Fortune Business Insights · Intel Market Research &nbsp;·&nbsp; Composite TAM across US + CA, UK, AU, DE, JP
      </div>
    </section>
  );
}

// ─── QUOTES ─────────────────────────────────────────────────
function Quotes() {
  const quotes = [
    {
      body: "We listed on Kickstarter twice and got buried under fidget cubes. The Forge gave us oxygen — and a mentor who actually understood our cell chemistry.",
      name: 'DR. NIA OKONKWO', role: 'Founder · Quantum Battery 2.0', av: 'green',
    },
    {
      body: "I back the Forge because every project on it has been pre-vetted for novelty. I'm not paying $80 to find out you reskinned a Bluetooth speaker.",
      name: 'JOHN CHEN', role: 'Backer · 14 projects funded', av: 'purple',
    },
    {
      body: "Pay-later means we could focus on the prototype, not the platform fees. By the time we owed anything, we'd already raised $1.2M.",
      name: 'SAM PATEL', role: 'Founder · Aether Loop', av: 'cyan',
    },
  ];
  return (
    <section className="gf-quotes">
      <div className="gf-container">
        <div className="gf-quotes__head">
          <div className="gf-eyebrow"><span className="dot" />SIGNAL · FROM THE FORGE</div>
          <h2 className="gf-quotes__title">Inventors and backers,<br/>on the record.</h2>
        </div>
        <div className="gf-quotes__grid">
          {quotes.map((q, i) => (
            <div className="gf-quote" key={i}>
              <div className="gf-quote__mark">"</div>
              <p className="gf-quote__body">{q.body}</p>
              <div className="gf-quote__person">
                <div className={`gf-quote__avatar ${q.av}`} />
                <div>
                  <div className="gf-quote__name">{q.name}</div>
                  <div className="gf-quote__role">{q.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── FINAL CTA ──────────────────────────────────────────────
function CTA() {
  return (
    <section className="gf-cta" id="manifesto">
      <div className="gf-cta__inner">
        <div className="gf-eyebrow" style={{ justifyContent: 'center', display: 'flex' }}><span className="dot" />THE NEXT RENAISSANCE</div>
        <h2 className="gf-cta__title" style={{ marginTop: 18 }}>Ignite the<br/>unimaginable.</h2>
        <p className="gf-cta__lead">
          Submit your project today. Pay nothing until you raise. Build with mentors who've shipped what you're trying to ship.
        </p>
        <div className="gf-cta__ctas">
          <a className="gf-btn gf-btn--primary gf-btn--xl" href="#">Submit a project →</a>
          <a className="gf-btn gf-btn--ghost gf-btn--xl" href="#">Become a backer</a>
        </div>
      </div>
    </section>
  );
}

// ─── FOOTER ─────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="gf-footer">
      <div className="gf-footer__grid">
        <div className="gf-footer__brand">
          <img src="assets/logo-white-on-black.png" alt="Gnosis Forge" />
          <p>Transforming innovation into reality. The crowdfunding platform exclusively for revolutionary ideas.</p>
        </div>
        <div className="gf-footer__col">
          <div className="gf-footer__head">PLATFORM</div>
          <a href="#">Browse projects</a>
          <a href="#">Submit a project</a>
          <a href="#">Curation criteria</a>
          <a href="#">Fee breakdown</a>
        </div>
        <div className="gf-footer__col">
          <div className="gf-footer__head">COMPANY</div>
          <a href="#">About</a>
          <a href="#">Manifesto</a>
          <a href="#">Press kit</a>
          <a href="#">Careers</a>
        </div>
        <div className="gf-footer__col">
          <div className="gf-footer__head">RESOURCES</div>
          <a href="#">Mentors</a>
          <a href="#">Whitepaper</a>
          <a href="#">Market analysis</a>
          <a href="#">Help center</a>
        </div>
        <div className="gf-footer__col">
          <div className="gf-footer__head">CONTACT</div>
          <a href="mailto:jeremy@gnosislabz.com">jeremy@gnosislabz.com</a>
          <a href="tel:7027012660">(702) 701-2660</a>
          <a href="https://gnosislabz.com">gnosislabz.com</a>
          <span style={{ color: 'var(--neon-green)', marginTop: 6, fontFamily: 'JetBrains Mono', fontSize: 12 }}>Las Vegas, NV</span>
        </div>
      </div>
      <div className="gf-footer__bar">
        <span>© 2025 GNOSIS FORGE INC. · ALL RIGHTS RESERVED</span>
        <span className="gf-footer__legal">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Cookies</a>
        </span>
        <div className="gf-footer__social">
          <a href="#" aria-label="X / Twitter" className="gf-social">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2H21.5l-7.5 8.57L23 22h-6.797l-5.32-6.957L4.8 22H1.54l8.038-9.18L1 2h6.954l4.81 6.36L18.244 2zm-1.193 18h1.832L7.05 4H5.084l11.967 16z"/></svg>
          </a>
          <a href="#" aria-label="LinkedIn" className="gf-social">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 11.001-4.121 2.06 2.06 0 010 4.121zM7.12 20.45H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0z"/></svg>
          </a>
          <a href="#" aria-label="Instagram" className="gf-social">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>
          </a>
          <a href="#" aria-label="YouTube" className="gf-social">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 00.5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 002.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 002.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z"/></svg>
          </a>
        </div>
        <span className="gf-footer__sig">// SIGNAL · TRANSMITTING</span>
      </div>
    </footer>
  );
}

// ─── TWEAKS PANEL ───────────────────────────────────────────
function Tweaks() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  // Apply accent override
  useEffect(() => {
    const root = document.documentElement;
    const map = {
      '#B5FF6E': null, // green = default, clear overrides
      '#8A4DFF': { hover: '#A875FF', glow: 'rgba(138,77,255,0.45)' },
      '#4FE3FF': { hover: '#7AECFF', glow: 'rgba(79,227,255,0.45)' },
      '#FFE863': { hover: '#FFF38A', glow: 'rgba(255,232,99,0.45)' },
    };
    const cfg = map[t.accent];
    if (!cfg) {
      root.style.removeProperty('--neon-green');
      root.style.removeProperty('--neon-green-bright');
      root.style.removeProperty('--glow-green');
    } else {
      root.style.setProperty('--neon-green', t.accent);
      root.style.setProperty('--neon-green-bright', cfg.hover);
      root.style.setProperty('--glow-green', cfg.glow);
    }
  }, [t.accent]);

  // Apply background
  useEffect(() => {
    const body = document.body;
    body.classList.remove('gf-grid-bg', 'gf-scanlines');
    if (t.background === 'grid') body.classList.add('gf-grid-bg');
    if (t.background === 'scan') body.classList.add('gf-scanlines');
  }, [t.background]);

  return (
    <TweaksPanel title="Tweaks">
      <TweakSection title="Accent">
        <TweakColor
          label="Primary accent"
          value={t.accent}
          onChange={v => setTweak('accent', v)}
          options={['#B5FF6E', '#8A4DFF', '#4FE3FF', '#FFE863']}
        />
      </TweakSection>
      <TweakSection title="Atmosphere">
        <TweakRadio
          label="Background"
          value={t.background}
          onChange={v => setTweak('background', v)}
          options={[
            { value: 'plain', label: 'Plain' },
            { value: 'grid', label: 'Grid' },
            { value: 'scan', label: 'Scan' },
          ]}
        />
      </TweakSection>
    </TweaksPanel>
  );
}

// ─── APP ────────────────────────────────────────────────────
function App() {
  return (
    <>
      <Nav />
      <Hero />
      <ManifestoTicker />
      <Divider index="01" label="THE FILTER" />
      <Features />
      <Divider index="02" label="THE FORGE FLOOR" accent="purple" />
      <Categories />
      <Divider index="03" label="THE NUMBERS" />
      <Stats />
      <Divider index="04" label="ON THE RECORD" accent="purple" />
      <Quotes />
      <CTA />
      <Footer />
      <Tweaks />
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
