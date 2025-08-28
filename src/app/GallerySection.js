"use client";

import Image from "next/image";

export default function Gallery() {
  const images = [
    { src: "/produksi1.jpg", alt: "Ruang Produksi" },
    { src: "/produksi2.jpg", alt: "Rak Bahan Mateial" },
    { src: "/produksi3.jpg", alt: "Mesin Produksi" },
    { src: "/produksi4.jpg", alt: "Mesin Produksi" },
    { src: "/produksi5.jpg", alt: "Mesin Produksi" },
    { src: "/produksi6.jpg", alt: "Proses Produksi" },
    { src: "/produksi7.jpg", alt: "Hasil Produksi" },
    { src: "/produksi8.webp", alt: "Hasil Produksi" },
  ];

  return (
    <section id="gallery" className="py-16 px-6 bg-gray-50">
      <h1 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-gray-800">
        Gallery
      </h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {images.map((image, idx) => (
          <div
            key={idx}
            className="relative bg-white rounded-2xl shadow-md overflow-hidden group hover:shadow-lg transition duration-300"
          >
            {/* Gambar dengan next/image */}
            <Image
              src={image.src}
              alt={image.alt}
              width={400}
              height={300}
              className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
            />

            {/* Overlay teks saat hover */}
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <p className="text-white text-sm text-center px-2">{image.alt}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
