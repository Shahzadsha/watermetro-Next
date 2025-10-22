"use client";

import Link from "next/link";

export default function Home() {
  return (
    <div
      className="min-h-screen bg-gradient-to-br from-sky-100 via-white to-blue-100 flex flex-col items-center px-4 relative overflow-hidden"
      style={{
        backgroundImage: "url('/watermetro02.avif')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* --- Semi-transparent overlay --- */}
      <div className="absolute inset-0 bg-white/50 pointer-events-none"></div>

      {/* --- MAIN CONTENT --- */}
      <div className="relative z-10 flex flex-col items-center w-full">
        {/* --- HERO SECTION --- */}
        <div className="text-center max-w-3xl mt-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-10">
            Smooth, <span className="text-sky-600">Eco-Friendly</span> Travel
            Across Kochi Waters
          </h1>

          <p className="text-1xl md:text-2xl text-dark-800 mb-10">
            Enjoy clean, fast, and sustainable water transport connecting Kochi’s
            vibrant communities.
          </p>

          {/* --- BUTTONS --- */}
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/terminals"
              className="bg-sky-500 hover:bg-sky-600 text-white font-medium py-2 px-6 rounded-lg shadow-md transition-all"
            >
              View Terminals
            </Link>

            <Link
              href="/booking"
              className="bg-green-500 hover:bg-green-600 text-white font-medium py-2 px-6 rounded-lg shadow-md transition-all"
            >
              Booking Now
            </Link>

            <Link
              href="/news"
              className="bg-white hover:bg-gray-100 text-sky-600 border border-sky-400 font-medium py-2 px-6 rounded-lg shadow-md transition-all"
            >
              Exclusive News
            </Link>

            <Link
              href="/image"
              className="bg-sky-100 hover:bg-sky-200 text-sky-700 font-medium py-2 px-6 rounded-lg border border-sky-300 shadow-md transition-all"
            >
              Image
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
