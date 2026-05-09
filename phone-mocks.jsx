/* global React */
// Animated phone-screen mockups for the landing page.
// Each is the *interior* of a phone (no chrome). Frame is added by IOSDevice.

const { useState, useEffect, useRef } = React;

// ─── helper: typewriter hook ────────────────────────────────
function useTypewriter(text, speed = 50, startAt = 0, key = 0) {
  const [out, setOut] = useState('');
  useEffect(() => {
    setOut('');
    let i = 0;
    const t0 = setTimeout(() => {
      const id = setInterval(() => {
        i++;
        setOut(text.slice(0, i));
        if (i >= text.length) clearInterval(id);
      }, speed);
    }, startAt);
    return () => clearTimeout(t0);
  }, [text, speed, startAt, key]);
  return out;
}

// ─── helper: looping step machine ───────────────────────────
function useLoop(steps, totalMs) {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setStep(s => (s + 1) % steps), totalMs / steps);
    return () => clearInterval(id);
  }, [steps, totalMs]);
  return step;
}

// ─── 1. Hero phone — submission → accepted ──────────────────
function PhoneHero() {
  const [cycle, setCycle] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setCycle(c => c + 1), 9000);
    return () => clearInterval(id);
  }, []);

  const title = useTypewriter('QUANTUM BATTERY 2.0', 60, 600, cycle);
  const desc  = useTypewriter('Solid-state, 1MWh density, room temperature operation. Zero rare earth.', 18, 2400, cycle);

  const [phase, setPhase] = useState(0);
  // 0 = filling, 1 = reviewing, 2 = accepted
  useEffect(() => {
    setPhase(0);
    const t1 = setTimeout(() => setPhase(1), 5800);
    const t2 = setTimeout(() => setPhase(2), 7400);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [cycle]);

  return (
    <div style={ph.screen}>
      <div style={ph.header}>
        <div style={ph.headerEyebrow}>// FORGE / SUBMIT</div>
        <div style={ph.headerStep}>STEP 02 / 04</div>
      </div>

      <div style={{ padding: '0 22px', flex: 1, display: 'flex', flexDirection: 'column', gap: 16 }}>
        <FieldLabel>Project name</FieldLabel>
        <FieldInput active={phase === 0}>
          <span style={{ color: 'var(--fg-1)' }}>{title}</span>
          {phase === 0 && title.length < 19 && <Caret />}
        </FieldInput>

        <FieldLabel>Category</FieldLabel>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {['HARDWARE', 'BIOTECH', 'ENERGY'].map((c, i) => (
            <Chip key={c} active={c === 'ENERGY' && cycle >= 0}>{c}</Chip>
          ))}
        </div>

        <FieldLabel>Pitch</FieldLabel>
        <FieldInput active={phase === 0} multi>
          <span style={{ color: 'var(--fg-2)', fontSize: 12, lineHeight: 1.4 }}>{desc}</span>
        </FieldInput>

        <div style={{ flex: 1 }} />

        {phase === 0 && (
          <button style={ph.submitBtn}>SUBMIT FOR REVIEW →</button>
        )}
        {phase === 1 && <ReviewingState />}
        {phase === 2 && <AcceptedState />}
      </div>
    </div>
  );
}

function FieldLabel({ children }) {
  return <div style={{
    fontFamily: 'JetBrains Mono, monospace', fontSize: 9,
    letterSpacing: '0.18em', textTransform: 'uppercase', color: '#6E6C66',
  }}>{children}</div>;
}
function FieldInput({ children, active, multi }) {
  return <div style={{
    background: '#0B0B12',
    border: `1px solid ${active ? 'rgba(181,255,110,0.5)' : '#2A2A3D'}`,
    boxShadow: active ? '0 0 0 3px rgba(181,255,110,0.08)' : 'none',
    borderRadius: 10, padding: '12px 14px',
    fontFamily: 'Chakra Petch, monospace', fontWeight: 500, fontSize: 13,
    letterSpacing: '0.04em', color: '#F4F1EA',
    minHeight: multi ? 56 : 'auto',
    display: 'flex', alignItems: multi ? 'flex-start' : 'center',
    transition: 'all .22s',
  }}>{children}</div>;
}
function Caret() {
  return <span style={{
    display: 'inline-block', width: 2, height: 14,
    background: 'var(--neon-green)', marginLeft: 2,
    animation: 'gf-blink 1s steps(2) infinite',
  }} />;
}
function Chip({ children, active }) {
  return <span style={{
    fontFamily: 'JetBrains Mono, monospace', fontSize: 10,
    letterSpacing: '0.18em', padding: '6px 12px', borderRadius: 999,
    border: `1px solid ${active ? 'var(--neon-green)' : '#2A2A3D'}`,
    background: active ? 'rgba(181,255,110,0.10)' : 'transparent',
    color: active ? 'var(--neon-green)' : '#B8B5AB',
    boxShadow: active ? '0 0 12px rgba(181,255,110,0.3)' : 'none',
  }}>{children}</span>;
}

function ReviewingState() {
  return (
    <div style={{
      padding: '20px 18px', borderRadius: 14,
      background: 'rgba(107,43,255,0.08)',
      border: '1px solid rgba(138,77,255,0.3)',
      marginBottom: 24,
    }}>
      <div style={{
        fontFamily: 'JetBrains Mono, monospace', fontSize: 10,
        letterSpacing: '0.2em', color: 'var(--neon-purple-bright)', marginBottom: 12,
      }}>// CURATION COMMITTEE REVIEW</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <Spinner color="var(--neon-purple-bright)" />
        <div style={{ fontFamily: 'Chakra Petch', fontSize: 13, letterSpacing: '0.06em', color: '#F4F1EA' }}>
          ANALYZING NOVELTY...
        </div>
      </div>
    </div>
  );
}

function AcceptedState() {
  return (
    <div style={{
      padding: '24px 18px 22px', borderRadius: 14, marginBottom: 24,
      background: 'rgba(181,255,110,0.10)',
      border: '1.5px solid var(--neon-green)',
      boxShadow: '0 0 0 4px rgba(181,255,110,0.08), 0 0 28px rgba(181,255,110,0.35)',
      animation: 'gf-pop 420ms cubic-bezier(0.34, 1.56, 0.64, 1)',
    }}>
      <div style={{
        fontFamily: 'JetBrains Mono, monospace', fontSize: 10,
        letterSpacing: '0.2em', color: 'var(--neon-green)', marginBottom: 8,
      }}>// STATUS · 2025-11-09 14:32 UTC</div>
      <div style={{
        fontFamily: 'Chakra Petch', fontWeight: 700, fontSize: 22,
        letterSpacing: '0.08em', color: '#F4F1EA',
        textShadow: '0 0 14px rgba(181,255,110,0.5)',
      }}>ACCEPTED INTO THE FORGE</div>
      <div style={{ marginTop: 8, fontSize: 12, color: '#B8B5AB' }}>
        Mentor pairing: <span style={{ color: 'var(--neon-green)' }}>Maya O. (Hardware)</span>
      </div>
    </div>
  );
}

function Spinner({ color = 'var(--neon-green)' }) {
  return <div style={{
    width: 16, height: 16, borderRadius: '50%',
    border: `2px solid ${color}30`, borderTopColor: color,
    animation: 'gf-spin 0.9s linear infinite',
  }} />;
}

// ─── 2. Curation phone — feed of submissions ────────────────
function PhoneCuration() {
  const items = [
    { name: 'Quantum Battery 2.0', tag: 'HARDWARE', verdict: 'accept' },
    { name: 'Phone Case w/ LED', tag: 'CONSUMER', verdict: 'reject' },
    { name: 'CRISPR Coral',       tag: 'BIOTECH',  verdict: 'accept' },
    { name: 'Fidget Cube V8',     tag: 'CONSUMER', verdict: 'reject' },
    { name: 'Aether Loop',        tag: 'ENERGY',   verdict: 'accept' },
    { name: 'Bluetooth Speaker',  tag: 'CONSUMER', verdict: 'reject' },
    { name: 'Nanosat Mesh',       tag: 'SPACE',    verdict: 'accept' },
    { name: 'Smart Water Bottle', tag: 'CONSUMER', verdict: 'reject' },
  ];
  const [revealed, setRevealed] = useState(0);
  useEffect(() => {
    const id = setInterval(() => {
      setRevealed(r => (r >= items.length ? 0 : r + 1));
    }, 900);
    return () => clearInterval(id);
  }, []);

  return (
    <div style={ph.screen}>
      <div style={ph.header}>
        <div style={ph.headerEyebrow}>// CURATION QUEUE</div>
        <div style={ph.headerStep}>LIVE</div>
      </div>
      <div style={{ padding: '4px 18px 16px', display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
        <div style={{
          display: 'flex', justifyContent: 'space-between', padding: '8px 6px',
          fontFamily: 'JetBrains Mono, monospace', fontSize: 10,
          letterSpacing: '0.16em', color: '#6E6C66',
        }}>
          <span>1,247 SUBMITTED · 7d</span>
          <span style={{ color: 'var(--neon-green)' }}>38 ACCEPTED</span>
        </div>
        {items.map((it, i) => (
          <CurationRow key={i} item={it} state={i < revealed ? 'judged' : (i === revealed ? 'reviewing' : 'queued')} />
        ))}
      </div>
    </div>
  );
}

function CurationRow({ item, state }) {
  const isAccept = item.verdict === 'accept';
  const judged = state === 'judged';
  const reviewing = state === 'reviewing';
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12,
      padding: '12px 14px', borderRadius: 10,
      background: judged && isAccept ? 'rgba(181,255,110,0.08)' :
                  judged && !isAccept ? 'rgba(255,61,203,0.05)' :
                  reviewing ? 'rgba(107,43,255,0.06)' : '#0B0B12',
      border: `1px solid ${
        judged && isAccept ? 'rgba(181,255,110,0.4)' :
        judged && !isAccept ? 'rgba(255,61,203,0.2)' :
        reviewing ? 'rgba(138,77,255,0.4)' : '#2A2A3D'
      }`,
      boxShadow: judged && isAccept ? '0 0 16px rgba(181,255,110,0.15)' : 'none',
      transition: 'all .3s var(--ease-out)',
      transform: reviewing ? 'translateX(4px)' : 'none',
    }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontFamily: 'Chakra Petch', fontWeight: 600, fontSize: 13,
          letterSpacing: '0.04em', color: '#F4F1EA',
          opacity: judged && !isAccept ? 0.4 : 1,
          textDecoration: judged && !isAccept ? 'line-through' : 'none',
          whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
        }}>{item.name}</div>
        <div style={{
          fontFamily: 'JetBrains Mono, monospace', fontSize: 9,
          letterSpacing: '0.16em', color: '#6E6C66', marginTop: 2,
        }}>{item.tag}</div>
      </div>
      {judged && isAccept && (
        <span style={{
          fontFamily: 'JetBrains Mono', fontSize: 9, fontWeight: 600,
          padding: '4px 8px', borderRadius: 999,
          background: 'rgba(181,255,110,0.15)', color: 'var(--neon-green)',
          letterSpacing: '0.16em', border: '1px solid var(--neon-green)',
        }}>✓ FORGE</span>
      )}
      {judged && !isAccept && (
        <span style={{
          fontFamily: 'JetBrains Mono', fontSize: 9, fontWeight: 600,
          padding: '4px 8px', borderRadius: 999,
          color: '#FF3DCB', letterSpacing: '0.16em',
          border: '1px solid rgba(255,61,203,0.3)',
        }}>DERIVATIVE</span>
      )}
      {reviewing && <Spinner color="var(--neon-purple-bright)" />}
      {state === 'queued' && (
        <span style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: '#3D3D55' }}>···</span>
      )}
    </div>
  );
}

// ─── 3. Pay-later phone — counter ticks up ──────────────────
function PhonePayLater() {
  const goal = 2000000;
  const [raised, setRaised] = useState(148392);
  const [backers, setBackers] = useState(412);
  const [feeShown, setFeeShown] = useState(false);

  useEffect(() => {
    let r = 148392, b = 412;
    const id = setInterval(() => {
      const inc = Math.floor(Math.random() * 12000) + 4000;
      r += inc;
      b += Math.floor(Math.random() * 18) + 4;
      if (r >= goal) {
        r = 148392; b = 412; setFeeShown(false);
      } else if (r > goal * 0.92 && !feeShown) {
        setFeeShown(true);
      }
      setRaised(r); setBackers(b);
    }, 320);
    return () => clearInterval(id);
  }, [feeShown]);

  const pct = Math.min(100, (raised / goal) * 100);

  return (
    <div style={ph.screen}>
      <div style={ph.header}>
        <div style={ph.headerEyebrow}>// LIVE RAISE · QB-2</div>
        <div style={{ ...ph.headerStep, color: 'var(--neon-green)' }}>● LIVE</div>
      </div>

      <div style={{ padding: '4px 22px 22px', display: 'flex', flexDirection: 'column', gap: 18, flex: 1 }}>
        <div>
          <div style={{
            fontFamily: 'JetBrains Mono', fontSize: 10, letterSpacing: '0.2em',
            color: '#6E6C66', marginBottom: 8,
          }}>// AMOUNT RAISED</div>
          <div style={{
            fontFamily: 'Michroma', fontSize: 32, lineHeight: 1, color: 'var(--neon-green)',
            WebkitTextStroke: '1px #050507', paintOrder: 'stroke fill',
            textShadow: '0 0 18px rgba(181,255,110,0.5)',
            letterSpacing: '0.01em',
          }}>${raised.toLocaleString()}</div>
          <div style={{
            fontFamily: 'JetBrains Mono', fontSize: 11,
            color: '#B8B5AB', marginTop: 6, letterSpacing: '0.06em',
          }}>OF ${(goal/1e6).toFixed(1)}M GOAL · {backers.toLocaleString()} BACKERS</div>
        </div>

        <div style={{
          height: 8, background: '#1F1F2E', borderRadius: 999, overflow: 'hidden',
        }}>
          <div style={{
            width: `${pct}%`, height: '100%',
            background: 'linear-gradient(90deg, var(--neon-purple-bright), var(--neon-green))',
            boxShadow: '0 0 14px var(--neon-green)',
            transition: 'width .3s var(--ease-out)',
          }} />
        </div>

        <div style={{
          marginTop: 6, padding: '18px 16px', borderRadius: 12,
          background: '#0B0B12', border: '1px solid #2A2A3D',
        }}>
          <div style={{
            fontFamily: 'JetBrains Mono', fontSize: 10, letterSpacing: '0.2em',
            color: '#6E6C66', marginBottom: 14,
          }}>// FEES TO DATE</div>
          <LedgerRow label="Submission fee" value="$0.00" />
          <LedgerRow label="Listing fee"    value="$0.00" />
          <LedgerRow label="Mentorship"     value="$0.00" />
          <LedgerRow label="Platform fee"
            value={feeShown ? "due on close" : "$0.00"}
            highlight={feeShown} />
          <div style={{ height: 1, background: '#2A2A3D', margin: '10px 0' }} />
          <LedgerRow
            label="OWED TODAY"
            value="$0.00"
            big highlight />
        </div>

        <div style={{
          fontFamily: 'JetBrains Mono', fontSize: 10,
          letterSpacing: '0.16em', color: '#6E6C66', textAlign: 'center',
        }}>
          // WE EARN ONLY WHEN YOU DO
        </div>
      </div>
    </div>
  );
}

function LedgerRow({ label, value, big, highlight }) {
  return <div style={{
    display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
    padding: big ? '6px 0' : '4px 0',
    fontFamily: big ? 'Chakra Petch' : 'Space Grotesk',
    fontSize: big ? 14 : 12, fontWeight: big ? 600 : 400,
    letterSpacing: big ? '0.08em' : '0.02em',
    color: big ? '#F4F1EA' : '#B8B5AB',
    textTransform: big ? 'uppercase' : 'none',
  }}>
    <span>{label}</span>
    <span style={{
      fontFamily: 'JetBrains Mono',
      color: highlight ? 'var(--neon-green)' : (big ? '#F4F1EA' : '#B8B5AB'),
      textShadow: highlight ? '0 0 8px rgba(181,255,110,0.5)' : 'none',
    }}>{value}</span>
  </div>;
}

// ─── 4. Mentor phone — chat with notes ──────────────────────
function PhoneMentor() {
  const messages = [
    { from: 'mentor', text: 'Reviewed your CAD files. Strong work on the cell architecture.' },
    { from: 'mentor', text: 'One concern: bearing tolerance at joint #4 is too tight for thermal expansion. Left a note in section 3.2.' },
    { from: 'you',    text: 'Good catch — running the FEA again with +0.08mm.' },
    { from: 'mentor', text: 'Also: your raise narrative buries the lede. Lead with the energy density figure.' },
    { from: 'mentor', text: 'I can intro you to two of my old colleagues at NREL this week.' },
  ];
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const id = setInterval(() => {
      setShown(s => (s >= messages.length ? 0 : s + 1));
    }, 1700);
    return () => clearInterval(id);
  }, []);

  return (
    <div style={ph.screen}>
      <div style={{ ...ph.header, paddingBottom: 8 }}>
        <div style={ph.headerEyebrow}>// MENTORSHIP</div>
        <div style={ph.headerStep}>● ONLINE</div>
      </div>

      <div style={{
        display: 'flex', alignItems: 'center', gap: 12, padding: '8px 22px 14px',
        borderBottom: '1px solid #1F1F2E',
      }}>
        <div style={{
          width: 40, height: 40, borderRadius: '50%',
          background: 'linear-gradient(135deg, var(--neon-purple-bright), var(--neon-purple-deep))',
          border: '1px solid rgba(255,255,255,0.1)',
          flexShrink: 0,
        }} />
        <div>
          <div style={{
            fontFamily: 'Chakra Petch', fontWeight: 600, fontSize: 14,
            letterSpacing: '0.04em', color: '#F4F1EA',
          }}>MAYA OKAFOR</div>
          <div style={{ fontFamily: 'JetBrains Mono', fontSize: 10, letterSpacing: '0.14em', color: 'var(--neon-purple-bright)' }}>
            HARDWARE · 2× FOUNDER
          </div>
        </div>
      </div>

      <div style={{ padding: '14px 18px', display: 'flex', flexDirection: 'column', gap: 10, flex: 1, overflow: 'hidden' }}>
        {messages.slice(0, shown).map((m, i) => (
          <div key={i} style={{
            alignSelf: m.from === 'you' ? 'flex-end' : 'flex-start',
            maxWidth: '82%',
            padding: '10px 14px', borderRadius: 14,
            background: m.from === 'you' ? 'rgba(181,255,110,0.12)' : '#1F1F2E',
            border: m.from === 'you' ? '1px solid rgba(181,255,110,0.3)' : '1px solid #2A2A3D',
            fontFamily: 'Space Grotesk', fontSize: 12.5, lineHeight: 1.45,
            color: '#F4F1EA',
            animation: 'gf-slide-up .3s var(--ease-out)',
          }}>{m.text}</div>
        ))}
        {shown < messages.length && (
          <div style={{
            alignSelf: 'flex-start',
            padding: '10px 14px', borderRadius: 14,
            background: '#1F1F2E', border: '1px solid #2A2A3D',
            display: 'flex', gap: 4,
          }}>
            <Dot delay={0} /><Dot delay={150} /><Dot delay={300} />
          </div>
        )}
      </div>
    </div>
  );
}

function Dot({ delay }) {
  return <div style={{
    width: 6, height: 6, borderRadius: '50%', background: '#6E6C66',
    animation: `gf-bounce 1.2s ease-in-out ${delay}ms infinite`,
  }} />;
}

const ph = {
  screen: {
    width: '100%', height: '100%', background: '#050507',
    display: 'flex', flexDirection: 'column',
    paddingTop: 60, // below status bar / dynamic island
    color: '#F4F1EA',
  },
  header: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    padding: '14px 22px 18px',
  },
  headerEyebrow: {
    fontFamily: 'JetBrains Mono, monospace', fontSize: 10,
    letterSpacing: '0.22em', color: 'var(--neon-green)',
  },
  headerStep: {
    fontFamily: 'JetBrains Mono, monospace', fontSize: 10,
    letterSpacing: '0.18em', color: '#6E6C66',
  },
  submitBtn: {
    background: 'var(--neon-green)', color: '#050507',
    border: 'none', padding: '14px 18px', borderRadius: 10,
    fontFamily: 'Chakra Petch', fontWeight: 700, fontSize: 13,
    letterSpacing: '0.16em', cursor: 'pointer', marginBottom: 24,
    boxShadow: '0 0 18px rgba(181,255,110,0.4)',
  },
};

Object.assign(window, {
  PhoneHero, PhoneCuration, PhonePayLater, PhoneMentor,
});
