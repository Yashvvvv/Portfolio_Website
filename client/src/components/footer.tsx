export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="max-w-5xl mx-auto px-6 py-6 text-xs text-muted-clr flex justify-between gap-4">
        <span>© {year} Yash Sharma</span>
        <span className="font-mono">Noida, India</span>
      </div>
    </footer>
  );
}
