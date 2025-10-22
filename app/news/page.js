import NewsList from "@/components/NewsList.js";

export default function NewsPage() {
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
      {/* --- 50% opacity overlay --- */}
      <div className="absolute inset-0 bg-white/50"></div>

      {/* --- Main Content --- */}
      <div className="relative z-10 min-h-screen py-10 px-4 w-full">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-sky-700 text-center mb-8">
            Exclusive WaterMetro News
          </h1>
          <NewsList />
        </div>
      </div>
    </div>
  );
}
