"use client";

export default function BackToTop() {
  return (
    <div className="flex justify-center my-8">
      <button
        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: "smooth",
          })
        }
        className="bg-[#D9BC4A] text-black px-4 py-2 pb-2 rounded-full font-semibold shadow-md hover:scale-105 transition-transform duration-300"
      >
        ↑
      </button>
    </div>
  );
}