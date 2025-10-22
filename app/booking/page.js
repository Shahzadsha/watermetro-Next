"use client";

export default function Booking() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("🎉 Booking Confirmed!");
  };

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-sky-100 via-white to-blue-100 flex flex-col items-center justify-center px-4 relative overflow-hidden"
      style={{
        backgroundImage: "url('/watermetro02.avif')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* --- 50% opacity overlay --- */}
      <div className="absolute inset-0 bg-white/50"></div>

      {/* --- Booking Form --- */}
      <div className="relative z-10 w-full max-w-md bg-white/60 backdrop-blur-md rounded-2xl shadow-lg p-6">
        <h2 className="text-2xl font-semibold text-sky-700 mb-6 text-center">
          Book Your WaterMetro Ride
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            required
            className="w-full border border-sky-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-sky-400 outline-none"
          />
          <input
            type="text"
            placeholder="Phone Number"
            required
            className="w-full border border-sky-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-sky-400 outline-none"
          />
          <input
            type="email"
            placeholder="Email Address"
            required
            className="w-full border border-sky-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-sky-400 outline-none"
          />
          <input
            type="number"
            placeholder="Number of Passengers"
            required
            className="w-full border border-sky-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-sky-400 outline-none"
          />

          {/* Modern Date & Time Section */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex flex-col w-full">
              <label className="text-sm text-gray-600 mb-1">Select Date</label>
              <input
                type="date"
                required
                min={new Date().toISOString().split("T")[0]} // prevent past dates
                className="w-full border border-sky-200 rounded-lg px-4 py-2 text-gray-700 focus:ring-2 focus:ring-sky-400 outline-none"
              />
            </div>

            <div className="flex flex-col w-full">
              <label className="text-sm text-gray-600 mb-1">Select Time</label>
              <input
                type="time"
                required
                className="w-full border border-sky-200 rounded-lg px-4 py-2 text-gray-700 focus:ring-2 focus:ring-sky-400 outline-none"
              />
            </div>
          </div>

          <select
            required
            className="w-full border border-sky-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-sky-400 outline-none"
          >
            <option value="">Select Route</option>
            <option value="Vytilla - Kakkanad">Vytilla - Kakkanad ₹40</option>
            <option value="High Court - Vypin">High Court - Vypin ₹20</option>
            <option value="Fort Kochi - Bolgatty">Fort Kochi - Bolgatty ₹30</option>
          </select>

          <button
            type="submit"
            className="w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg shadow-md transition-all"
          >
            Confirm Booking
          </button>
        </form>
      </div>
    </div>
  );
}
