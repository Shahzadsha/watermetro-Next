import TerminalList from "@/components/TerminalList";

export default function TerminalsPage() {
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

      {/* --- Main content --- */}
      <div className="relative z-10 w-full max-w-5xl py-10">
        <h1 className="text-4xl font-bold text-sky-700 text-center mb-8">
          All Terminals
        </h1>
        <TerminalList />
      </div>
    </div>
  );
}
