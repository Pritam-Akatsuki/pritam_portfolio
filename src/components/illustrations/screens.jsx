import { useEffect, useState } from 'react';
import { FiSearch, FiBookmark, FiBell, FiChevronRight } from 'react-icons/fi';
import useReducedMotion from '../../hooks/useReducedMotion';

// Simplified, hand-drawn versions of each app's main screen.
// They're illustrations, not screenshots — the real apps are client work.

export function JobsScreen() {
  const jobs = [
    { t: 'Flutter Developer', c: 'Nexa Labs', l: 'Athens · Hybrid', bg: '#2f45ff', i: 'N', saved: true },
    { t: 'Mobile QA Engineer', c: 'Orbit', l: 'Remote', bg: '#e2563b', i: 'O' },
    { t: 'UI Designer', c: 'Kyma Studio', l: 'Thessaloniki', bg: '#128a4a', i: 'K' },
  ];
  return (
    <div className="ui">
      <div className="ui-row">
        <div>
          <div className="ui-small">Good morning</div>
          <div className="ui-title">Find your job</div>
        </div>
        <div className="ui-lang"><span className="on">EN</span><span>ΕΛ</span></div>
      </div>
      <div className="ui-search"><FiSearch /> Flutter developer</div>
      <div className="ui-chips">
        <span className="ui-chip on">All</span>
        <span className="ui-chip">Remote</span>
        <span className="ui-chip">Full-time</span>
        <span className="ui-chip">Saved</span>
      </div>
      {jobs.map(j => (
        <div key={j.t} className="ui-card ui-row" style={{ justifyContent: 'flex-start', gap: '0.7em' }}>
          <span className="ui-logo" style={{ background: j.bg }}>{j.i}</span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="ui-strong" style={{ fontSize: '0.88em' }}>{j.t}</div>
            <div className="ui-tiny">{j.c} · {j.l}</div>
          </div>
          <FiBookmark style={{ color: j.saved ? 'var(--accent)' : 'var(--ui-muted)', fill: j.saved ? 'currentColor' : 'none' }} />
        </div>
      ))}
      <div className="ui-tabbar"><i className="ui-tab on" /><i className="ui-tab" /><i className="ui-tab" /><i className="ui-tab" /></div>
    </div>
  );
}

function useCountdown(startSeconds) {
  const reduced = useReducedMotion();
  const [s, setS] = useState(startSeconds);
  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setS(v => (v > 0 ? v - 1 : startSeconds)), 1000);
    return () => clearInterval(id);
  }, [reduced, startSeconds]);
  const hh = String(Math.floor(s / 3600)).padStart(2, '0');
  const mm = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  return `${hh}:${mm}:${ss}`;
}

export function PerksScreen() {
  const ends = useCountdown(2 * 3600 + 14 * 60 + 9);
  return (
    <div className="ui">
      <div className="ui-row">
        <div className="ui-title">Perks</div>
        <FiBell />
      </div>
      <div className="ui-member">
        <div className="ui-tiny" style={{ color: 'rgba(255,255,255,0.65)' }}>Membership</div>
        <div className="ui-strong" style={{ fontSize: '1.05em', margin: '0.15em 0 1.1em' }}>Gold · Employee</div>
        <div className="ui-row">
          <span style={{ letterSpacing: '0.15em', fontSize: '0.8em' }}>•••• 0428</span>
          <span className="ui-pill" style={{ background: 'rgba(255,255,255,0.15)', color: '#fff' }}>Show QR</span>
        </div>
      </div>
      <div className="ui-row">
        <span className="ui-strong">Offers for you</span>
        <span className="ui-tiny">See all</span>
      </div>
      <div className="ui-card">
        <div className="ui-row">
          <span className="ui-strong" style={{ fontSize: '0.9em' }}>30% off · Café Aroma</span>
          <span className="ui-pill" style={{ background: '#fde5b5', color: '#8a5a00' }}>In-store</span>
        </div>
        <div className="ui-tiny" style={{ marginTop: '0.35em' }}>
          Ends in <b style={{ color: 'var(--ui-ink)', fontVariantNumeric: 'tabular-nums' }}>{ends}</b>
        </div>
      </div>
      <div className="ui-card">
        <div className="ui-row">
          <span className="ui-strong" style={{ fontSize: '0.9em' }}>₹500 voucher · FitHub</span>
          <span className="ui-pill" style={{ background: '#dfe4ff', color: '#2f45ff' }}>Online</span>
        </div>
        <div className="ui-tiny" style={{ marginTop: '0.35em' }}>Redeemed · 12 Nov</div>
      </div>
      <div className="ui-tabbar"><i className="ui-tab" /><i className="ui-tab on" /><i className="ui-tab" /><i className="ui-tab" /></div>
    </div>
  );
}

export function FoodScreen() {
  const items = [
    { n: 'Paneer Wrap', p: '₹149', c: 'linear-gradient(135deg,#f6c26b,#e2843b)' },
    { n: 'Veg Thali', p: '₹249', c: 'linear-gradient(135deg,#9ed36a,#4f9a3a)' },
    { n: 'Cold Coffee', p: '₹99', c: 'linear-gradient(135deg,#c9a27c,#7a5234)' },
    { n: 'Masala Dosa', p: '₹129', c: 'linear-gradient(135deg,#f3dc8a,#d39b2a)' },
  ];
  return (
    <div className="ui">
      <div>
        <div className="ui-tiny">Deliver to</div>
        <div className="ui-strong">Home · Ratnagiri ▾</div>
      </div>
      <div className="ui-chips">
        <span className="ui-chip on">Popular</span>
        <span className="ui-chip">Meals</span>
        <span className="ui-chip">Drinks</span>
        <span className="ui-chip">Snacks</span>
      </div>
      <div className="ui-food-grid">
        {items.map(i => (
          <div key={i.n} className="ui-card" style={{ padding: '0.5em' }}>
            <div className="ui-food-img" style={{ background: i.c }} />
            <div className="ui-strong" style={{ fontSize: '0.8em' }}>{i.n}</div>
            <div className="ui-row">
              <span className="ui-tiny">{i.p}</span>
              <span className="ui-pill" style={{ background: 'var(--ui-ink)', color: 'var(--ui-bg)' }}>+</span>
            </div>
          </div>
        ))}
      </div>
      <div className="ui-cartbar">
        <span>2 items · ₹398</span>
        <span style={{ display: 'inline-flex', alignItems: 'center' }}>View cart <FiChevronRight /></span>
      </div>
    </div>
  );
}

export function CrmScreen() {
  const leads = [
    { n: 'Rohan Patil', s: 'New', bg: '#dfe4ff', fg: '#2f45ff' },
    { n: 'Sneha Joshi', s: 'Follow-up', bg: '#fde5b5', fg: '#8a5a00' },
    { n: 'Amit Kulkarni', s: 'Won', bg: '#d6efdc', fg: '#128a4a' },
  ];
  return (
    <div className="ui">
      <div className="ui-row">
        <div className="ui-title">Today</div>
        <span className="ui-pill" style={{ background: 'var(--accent)', color: '#fff' }}>3 calls due</span>
      </div>
      <div className="ui-card">
        <div className="ui-row" style={{ marginBottom: '0.5em' }}>
          <span className="ui-small">Leads this week</span>
          <span className="ui-strong">24</span>
        </div>
        <div className="ui-bars">
          {[40, 65, 35, 80, 55, 90, 60].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}
        </div>
      </div>
      <div className="ui-strong">Follow-ups</div>
      {leads.map(l => (
        <div key={l.n} className="ui-card ui-row" style={{ justifyContent: 'flex-start', gap: '0.6em', padding: '0.6em 0.7em' }}>
          <span className="ui-avatar" style={{ background: l.bg, color: l.fg }}>{l.n[0]}</span>
          <span className="ui-strong" style={{ flex: 1, fontSize: '0.85em' }}>{l.n}</span>
          <span className="ui-pill" style={{ background: l.bg, color: l.fg }}>{l.s}</span>
        </div>
      ))}
      <div className="ui-tabbar"><i className="ui-tab" /><i className="ui-tab" /><i className="ui-tab on" /><i className="ui-tab" /></div>
    </div>
  );
}

export function TurfScreen() {
  const slots = [
    { t: '6:00', s: 'booked' }, { t: '7:00', s: 'free' }, { t: '8:00', s: 'on' },
    { t: '9:00', s: 'free' }, { t: '18:00', s: 'booked' }, { t: '19:00', s: 'free' },
  ];
  const days = [['Mon', 12], ['Tue', 13], ['Wed', 14], ['Thu', 15]];
  return (
    <div className="ui">
      <div className="ui-row">
        <div>
          <div className="ui-tiny">Near you</div>
          <div className="ui-title">Book a turf</div>
        </div>
        <span className="ui-pill" style={{ background: 'var(--ui-card)', color: 'var(--ui-ink)' }}>2 km</span>
      </div>
      <div className="ui-map">
        <i className="ui-pin" style={{ left: '22%', top: '30%' }} />
        <i className="ui-pin on" style={{ left: '56%', top: '52%' }} />
        <i className="ui-pin" style={{ left: '78%', top: '24%' }} />
        <span className="ui-map-label">Kick-Off Arena · ₹1,200/hr</span>
      </div>
      <div className="ui-chips">
        {days.map(([d, n], i) => (
          <span key={d} className={`ui-chip ui-day ${i === 1 ? 'on' : ''}`}>
            <span>{d}</span><b>{n}</b>
          </span>
        ))}
      </div>
      <div className="ui-slots">
        {slots.map(s => <span key={s.t} className={`ui-slot ${s.s}`}>{s.t}</span>)}
      </div>
      <div className="ui-card ui-row" style={{ justifyContent: 'flex-start', gap: '0.6em', padding: '0.55em 0.7em' }}>
        <span className="ui-avatar" style={{ background: '#d3eeec', color: '#0f766e' }}>C</span>
        <div style={{ flex: 1 }}>
          <div className="ui-strong" style={{ fontSize: '0.82em' }}>Trial with Coach Arjun</div>
          <div className="ui-tiny">Football · Sat 7 AM</div>
        </div>
        <span className="ui-pill" style={{ background: '#0f766e', color: '#fff' }}>Book</span>
      </div>
      <div className="ui-cartbar" style={{ background: '#0f766e', boxShadow: '0 0.6em 1.2em -0.6em rgba(15,118,110,0.7)' }}>
        <span>Tue 13 · 8:00 · ₹1,200</span>
        <span>Split &amp; pay</span>
      </div>
    </div>
  );
}
