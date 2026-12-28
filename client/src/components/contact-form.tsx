import { useState } from 'react';
import { ArrowRight, Check, Loader2 } from 'lucide-react';
import { SITE } from '@/content';

type Mode = 'project' | 'hire';
const BUDGETS = ['Under ₹25k', '₹25k–75k', '₹75k–2L', '₹2L+', 'Not sure yet'];
const TIMELINES = ['ASAP', '1–2 months', 'Flexible'];

function Pills({ label, options, value, onChange }: { label: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <fieldset>
      <legend>{label}</legend>
      <div className="pills">
        {options.map((o) => (
          <button key={o} type="button" onClick={() => onChange(o)} className={`pill ${value === o ? 'is-on' : ''}`} aria-pressed={value === o}>
            {o}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export function ContactForm() {
  const [mode, setMode] = useState<Mode>('project');
  const [budget, setBudget] = useState('');
  const [timeline, setTimeline] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get('botcheck')) return;
    const name = String(data.get('name') || '');
    const payload = {
      access_key: SITE.web3formsKey,
      subject: mode === 'project' ? `New project inquiry from ${name}` : `Hiring inquiry from ${name}`,
      from_name: 'yashsharma054.dev',
      name,
      email: data.get('email'),
      inquiry: mode === 'project' ? 'Freelance project' : 'Hiring for a role',
      ...(mode === 'project' ? { budget: budget || 'Not given', timeline: timeline || 'Not given' } : { company: data.get('company') || '' }),
      message: data.get('message'),
    };
    setState('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.success !== false) {
        setState('sent');
        form.reset();
      } else setState('error');
    } catch {
      setState('error');
    }
  };

  if (state === 'sent') {
    return (
      <div className="form justify-items-start" role="status">
        <Check size={34} aria-hidden />
        <h3 className="text-2xl">Got it. I'll reply within a day.</h3>
        <p>If it's urgent, email me directly at {SITE.email}.</p>
        <button type="button" className="lnk" onClick={() => setState('idle')}>Send another message</button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="form">
      <div className="seg" role="tablist" aria-label="What is this about?">
        <button type="button" role="tab" aria-selected={mode === 'project'} className={mode === 'project' ? 'is-on' : ''} onClick={() => setMode('project')}>
          I have a project
        </button>
        <button type="button" role="tab" aria-selected={mode === 'hire'} className={mode === 'hire' ? 'is-on' : ''} onClick={() => setMode('hire')}>
          I'm hiring
        </button>
      </div>
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden />
      <div className="form-two">
        <label>
          <span>Your name</span>
          <input name="name" required autoComplete="name" className="field" />
        </label>
        <label>
          <span>Email</span>
          <input name="email" type="email" required autoComplete="email" className="field" />
        </label>
      </div>
      {mode === 'hire' && (
        <label>
          <span>Company (optional)</span>
          <input name="company" autoComplete="organization" className="field" />
        </label>
      )}
      <label>
        <span>{mode === 'project' ? 'What are you building?' : 'The role'}</span>
        <textarea
          name="message"
          required
          rows={4}
          className="field resize-y"
          placeholder={mode === 'project' ? 'An app idea, a backend, something that needs fixing…' : 'The role, the team, and a link to the job post'}
        />
      </label>
      {mode === 'project' && (
        <>
          <Pills label="Budget" options={BUDGETS} value={budget} onChange={setBudget} />
          <Pills label="Timeline" options={TIMELINES} value={timeline} onChange={setTimeline} />
        </>
      )}
      <button type="submit" className="btn btn-main" disabled={state === 'sending'}>
        {state === 'sending' ? <Loader2 size={17} className="animate-spin" aria-hidden /> : null}
        {state === 'sending' ? 'Sending…' : 'Send it. I reply within 24 h'}
        {state !== 'sending' && <ArrowRight size={17} className="arrow" aria-hidden />}
      </button>
      {state === 'error' && (
        <p className="form-error" role="alert">
          That didn't go through. Email me at <a className="underline" href={`mailto:${SITE.email}`}>{SITE.email}</a> instead.
        </p>
      )}
    </form>
  );
}
