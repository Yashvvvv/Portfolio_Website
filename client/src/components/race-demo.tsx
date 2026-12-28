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

type Phase = 'idle' | 'running' | 'lock' | 'none';
const MESSAGE: Record<Phase, string> = {
  idle: 'Replays the measured result of ConcurrentPurchaseStressTest. Run it with the seat lock, then without.',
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
      <div className="seats" aria-hidden>
        {ALL.map((i) => (
          <i key={i} className={`${i >= SEATS ? 'x' : ''}${rank[i] < sold ? ' on' : ''}`} />
        ))}
      </div>
    </div>
  );
}
