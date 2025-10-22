export default function ImageGallery() {
  const images = [
    "watermetro01.avif", "watermetro02.avif", "watermetro03.avif",
    "watermetro1.avif", "watermetro2.avif", "watermetro3.avif",
    "watermetro4.avif", "watermetro5.avif", "watermetro6.avif",
    "watermetro04.avif", "watermetro05.avif", "watermetro06.avif",
    "watermetro7.avif", "watermetro8.avif", "watermetro9.avif",
  ];

  return (
    
    <div className="text-center text-gray-700 mt-12 space-y-6 px-4">
      <h2 className="text-4xl font-semibold text-gray-900 mb-6">
        Kochi WaterMetro Gallery
      </h2>
      <div className="flex flex-wrap justify-center gap-10">
        {images.map((img, i) => (
          <img
            key={i}
            src={`/${img}`}
            alt={`WaterMetro ${i + 1}`}
            className="rounded-2xl shadow-lg w-80 h-56 object-cover border border-sky-100"
          />
        ))}
      </div>
    </div>
  );
}
