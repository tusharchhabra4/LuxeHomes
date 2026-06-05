export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#071633] flex items-center justify-center text-white">
      <div className="text-center max-w-md px-6">
        <h1 className="text-5xl font-bold text-[#F5F1DD] mb-4">404 — Page Not Found</h1>
        <p className="text-slate-300 mb-6">Sorry, we couldn't find that page.</p>
        <a href="/" className="inline-block bg-[#D9BC4A] text-black px-6 py-3 rounded-full font-semibold">
          Go home
        </a>
      </div>
    </div>
  );
}
