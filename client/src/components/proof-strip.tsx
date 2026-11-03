
const PROOF_ITEMS = [
  { value: '3', label: 'platforms served by one Kotlin core: Android, Flutter, React Native' },
  { value: '~15', label: 'campaign formats shipped in a production SDK' },
  { value: '~30', label: 'alpha releases of the shared Kotlin core, published via JitPack' },
  { value: '50/50', label: 'seats sold to 200 concurrent buyers, 5 of 5 runs (VenueSync)' },
];

export function ProofStrip() {
  return (
    <section aria-label="Highlights" className="py-10 grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-8 border-b border-line">
      {PROOF_ITEMS.map((item, i) => (
        <div
          key={item.value}
        >
          <div className="font-mono text-3xl font-bold text-accent">{item.value}</div>
          <div className="text-sm text-muted-clr mt-1.5 leading-snug">{item.label}</div>
        </div>
      ))}
    </section>
  );
}
