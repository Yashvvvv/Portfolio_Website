export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-paper px-6">
      <div className="text-center">
        <p className="font-mono text-sm text-accent mb-3">404</p>
        <h1 className="text-2xl font-bold mb-2 text-ink">This page doesn't exist.</h1>
        <a href="/" className="text-sm text-accent hover:underline">Back to the portfolio →</a>
      </div>
    </div>
  );
}
