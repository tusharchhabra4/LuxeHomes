export default function Loading() {
  return (
    <div className="min-h-screen bg-[#071633] flex items-center justify-center text-white">
      <div className="text-center">
        <div className="text-2xl font-semibold mb-2">Loading...</div>
        <div className="w-10 h-10 rounded-full border-4 border-t-transparent border-white mx-auto animate-spin" />
      </div>
    </div>
  );
}
