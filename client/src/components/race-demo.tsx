import { useEffect, useRef, useState } from 'react';

const SEATS = 50;
const OVERSOLD = 8;
const MS_PER_SALE = 20;
const ALL = Array.from({ length: SEATS + OVERSOLD }, (_, i) => i);

/** Order of sale per seat: the real seats sell in random order, the oversold ones always come last. */
function shuffledRank() {
  const rank = [...ALL];
  for (let i = SEATS - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [rank[i], rank[j]] = [rank[j], rank[i]];
  }
  return rank;
}

/** Ten seats a row, five each side of the aisle (column 6). The oversold eight sit centred behind the last row. */
function place(i: number) {
  const n = i < SEATS ? i % 10 : i - SEATS + 1;
  const fromAisle = n < 5 ? 4 - n : n - 5;
  return { gridColumn: n < 5 ? n + 1 : n + 2, transform: `translateY(${-2.2 * fromAisle * fromAisle}%)` };
}

const shade = (percent: number) => ({ fill: `color-mix(in oklab, currentColor ${percent}%, #0d0907)` });

/** One theatre seat from the front, and the outline of a seat that was sold but doesn't exist. */
function SeatShapes() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }}>
      <symbol id="seat" viewBox="0 0 40 40">
        <path d="M11 35h4v4h-4zM25 35h4v4h-4z" style={shade(38)} />
        <path d="M8.5 24V8a7 7 0 0 1 7-7h9a7 7 0 0 1 7 7v16z" style={shade(76)} />
        <path d="M13 20V9.5A4 4 0 0 1 17 5.5h6a4 4 0 0 1 4 4V20z" style={shade(88)} />
        <rect x="8" y="24.5" width="24" height="10.5" rx="4" fill="currentColor" />
        <rect x="1.5" y="15.5" width="6" height="20" rx="3" style={shade(56)} />
        <rect x="32.5" y="15.5" width="6" height="20" rx="3" style={shade(56)} />
      </symbol>
      <symbol id="no-seat" viewBox="0 0 40 40">
        <path d="M8.5 15.5V8a7 7 0 0 1 7-7h9a7 7 0 0 1 7 7v7.5h4a3 3 0 0 1 3 3V32a3 3 0 0 1-3 3h-31a3 3 0 0 1-3-3V18.5a3 3 0 0 1 3-3z" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4.5 3" />
      </symbol>
    </svg>
  );
}

type Phase = 'idle' | 'running' | 'lock' | 'none';
const MESSAGE: Record<Phase, string> = {
  idle: 'A replay of my recorded stress test. Run it with the seat lock, then without.',
  running: '200 buyers racing for 50 seats…',
  lock: 'With the lock: exactly 50 sold, 150 refused. 5 of 5 runs.',
  none: 'Without the lock: up to 58 sold for 50 seats. Oversold in 4 of 5 runs.',
};

/**
 * Replays the measured result of VenueSync's ConcurrentPurchaseStressTest.
 * Not a live benchmark: the numbers are the recorded outcomes (5/5 exact with the lock;
 * without it, oversold in 4 of 5 runs, up to 58 tickets for 50 seats).
 */
export function RaceDemo({ className = '' }: { className?: string }) {
  const [rank, setRank] = useState(ALL);
  const [sold, setSold] = useState(0);
  const [phase, setPhase] = useState<Phase>('idle');
  const timer = useRef<number>();

  useEffect(() => () => window.clearInterval(timer.current), []);

  const run = (mode: 'lock' | 'none') => {
    const total = mode === 'lock' ? SEATS : SEATS + OVERSOLD;
    window.clearInterval(timer.current);
    setRank(shuffledRank());
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setSold(total);
      setPhase(mode);
      return;
    }
    setSold(0);
    setPhase('running');
    // Elapsed time, not ticks: browsers slow timers down in background tabs.
    const start = Date.now();
    timer.current = window.setInterval(() => {
      const count = Math.min(total, Math.ceil((Date.now() - start) / MS_PER_SALE));
      setSold(count);
      if (count === total) {
        window.clearInterval(timer.current);
        setPhase(mode);
      }
    }, MS_PER_SALE);
  };

  return (
    <div className={`race ${className}`}>
      <div>
        <h3>200 buyers, 50 seats</h3>
        <p className="race-out" aria-live="polite">{MESSAGE[phase]}</p>
        <div className="race-act">
          <button type="button" className="btn btn-main" onClick={() => run('lock')}>Run with the lock</button>
          <button type="button" className="btn btn-line" onClick={() => run('none')}>Remove the lock</button>
        </div>
      </div>
      <div className="house" aria-hidden>
        <SeatShapes />
        <div className="stage">Stage</div>
        <div className="seats">
          {ALL.map((i) => (
            <svg key={i} style={place(i)} className={`${i >= SEATS ? 'x' : ''}${rank[i] < sold ? ' on' : ''}`}>
              <use href={i >= SEATS ? '#no-seat' : '#seat'} />
            </svg>
          ))}
        </div>
      </div>
    </div>
  );
}
