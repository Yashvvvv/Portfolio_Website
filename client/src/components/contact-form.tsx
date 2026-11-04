import { useState } from 'react';
import { ArrowRight, Check, Loader2 } from 'lucide-react';
import { SITE } from '@/content';

type Mode = 'project' | 'hire';
const BUDGETS = ['Under ₹25k', '₹25k–75k', '₹75k–2L', '₹2L+', 'Not sure yet'];
const TIMELINES = ['ASAP', '1–2 months', 'Flexible'];

function Pills({ label, options, value, onChange }: { label: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <fieldset>
      <legend className="field-label">{label}</legend>
      <div className="flex flex-wrap gap-1.5 mt-1.5">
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
      <div className="card p-7 flex flex-col items-start gap-3" role="status">
        <span className="w-10 h-10 rounded-full bg-[#e7f4ec] text-[#0f7a4f] grid place-items-center"><Check className="w-5 h-5" /></span>
        <p className="text-lg font-bold text-ink">Got it. I'll reply within a day.</p>
        <p className="text-sm text-muted-clr">If it's urgent, email me directly at {SITE.email}.</p>
        <button className="text-sm text-accent hover:underline" onClick={() => setState('idle')}>Send another message</button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card p-5 sm:p-6 flex flex-col gap-4" noValidate={false}>
      <div className="seg" role="tablist" aria-label="What is this about?">
        <button type="button" role="tab" aria-selected={mode === 'project'} className={mode === 'project' ? 'is-on' : ''} onClick={() => setMode('project')}>
          I have a project
        </button>
        <button type="button" role="tab" aria-selected={mode === 'hire'} className={mode === 'hire' ? 'is-on' : ''} onClick={() => setMode('hire')}>
          I'm hiring
        </button>
      </div>
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden />
      <div className="grid sm:grid-cols-2 gap-3">
        <label className="flex flex-col gap-1.5">
          <span className="field-label">Your name</span>
          <input name="name" required autoComplete="name" className="field" />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="field-label">Email</span>
          <input name="email" type="email" required autoComplete="email" className="field" />
        </label>
      </div>
      {mode === 'hire' && (
        <label className="flex flex-col gap-1.5">
          <span className="field-label">Company (optional)</span>
          <input name="company" autoComplete="organization" className="field" />
        </label>
      )}
      <label className="flex flex-col gap-1.5">
        <span className="field-label">{mode === 'project' ? 'What are you building?' : 'The role'}</span>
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
      <button type="submit" className="btn-accent justify-center !py-3" disabled={state === 'sending'}>
        {state === 'sending' ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
        {state === 'sending' ? 'Sending…' : 'Send it. I reply within 24 h'}
        {state !== 'sending' && <ArrowRight className="w-4 h-4 arrow" />}
      </button>
      {state === 'error' && (
        <p className="text-sm text-[#b42318]" role="alert">
          That didn't go through. Email me at <a className="underline" href={`mailto:${SITE.email}`}>{SITE.email}</a> instead.
        </p>
      )}
    </form>
  );
}
