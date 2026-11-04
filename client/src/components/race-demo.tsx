import { useState } from 'react';

/**
 * Replays the measured result of VenueSync's ConcurrentPurchaseStressTest.
 * Not a live benchmark: the numbers are the recorded outcomes (5/5 exact with the lock;
 * without it, oversold in 4 of 5 runs, up to 58 tickets for 50 seats).
 */
export function RaceDemo() {
  const [noLock, setNoLock] = useState(false);
  const [phase, setPhase] = useState<'idle' | 'running' | 'done'>('idle');
  const [result, setResult] = useState<{ lock: boolean } | null>(null);

  const run = () => {
    setPhase('running');
    setResult(null);
    window.setTimeout(() => {
      setResult({ lock: !noLock });
      setPhase('done');
    }, 420);
  };

  const sold = result ? (result.lock ? 50 : 58) : 0;
  const soldPct = result ? (result.lock ? 100 : (50 / 58) * 100) : 0;
  const overPct = result && !result.lock ? (8 / 58) * 100 : 0;

  return (
    <div className="race">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <p className="text-[13.5px] font-semibold text-ink">Run the stress test</p>
        <div className="flex items-center gap-3">
          <label className="text-[13px] text-muted-clr flex items-center gap-1.5 cursor-pointer select-none">
            <input type="checkbox" checked={noLock} onChange={(e) => setNoLock(e.target.checked)} className="accent-[var(--accent)]" />
            remove the seat lock
          </label>
          <button type="button" onClick={run} className="btn-primary !py-1.5 !px-3 text-[13px]" disabled={phase === 'running'}>
            200 buyers → 50 seats
          </button>
        </div>
      </div>
      <div className="race-meter" role="img" aria-label={result ? `${sold} tickets sold for 50 seats` : 'Not run yet'}>
        <span className="race-sold" style={{ width: `${soldPct}%` }} />
        <span className="race-over" style={{ width: `${overPct}%` }} />
      </div>
      <p className="font-mono text-[12.5px] text-[#4a4842] min-h-[18px]" aria-live="polite">
        {phase === 'running' && '200 buyers racing for 50 seats…'}
        {phase === 'idle' && 'Replays the measured result of ConcurrentPurchaseStressTest.'}
        {phase === 'done' && result?.lock && 'With the lock: exactly 50 sold, 150 refused. 5 of 5 runs.'}
        {phase === 'done' && result && !result.lock && 'Without the lock: up to 58 sold for 50 seats. Oversold in 4 of 5 runs.'}
      </p>
    </div>
  );
}
