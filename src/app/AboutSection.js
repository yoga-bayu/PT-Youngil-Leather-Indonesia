"use client";

import Navbar from "./Components/Navbar";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div>
      {/* Section Judul */}
      <section id="about" className="py-12 text-center">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-4xl font-bold text-gray-800 pt-10">
          About Us
        </h1>
      </section>

      {/* Section Gambar & Teks */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Gambar */}
        <div className="flex justify-center">
          <Image
            src="/aboutimage.jpg"
            alt="About Youngil Leather"
            width={600}
            height={400}
            className="rounded-2xl shadow-lg w-full max-w-md md:max-w-lg lg:max-w-xl object-cover"
          />
        </div>

        {/* Teks Profil & Sejarah */}
        <div>
          <h2 className="text-2xl sm:text-3xl md:text-3xl font-semibold mb-6 text-gray-800">
            Who We Are
          </h2>
          <p className="text-base sm:text-lg md:text-xl lg:text-xl text-gray-700 leading-relaxed">
            PT Youngil Leather Indonesia didirikan pada tahun 2009 di Tangerang,
            Banten, sebagai bagian dari Young IL Leather Co. Ltd. (Korea Selatan)
            yang telah berdiri sejak 1980. Sejak awal, kami hadir sebagai perusahaan
            manufaktur kulit yang berfokus pada produksi{" "}
            <span className="font-semibold">PU splits, suede, dan full-grain leather</span>{" "}
            untuk memenuhi kebutuhan brand-brand global di industri alas kaki, tas, dan fashion.
          </p>
          <p className="mt-4 text-base sm:text-lg md:text-xl lg:text-xl text-gray-700 leading-relaxed">
            Dengan lebih dari empat dekade pengalaman melalui grup perusahaan induk,
            kami terus berkembang menjadi salah satu pemasok kulit terpercaya di Asia,
            dengan fasilitas modern dan standar internasional yang diakui dunia.
          </p>
        </div>
      </div>

      {/* Section Poin-Poin */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 space-y-10">
        {/* Fasilitas */}
        <div>
          <h3 className="text-xl md:text-2xl font-semibold text-gray-800 mb-2">Fasilitas</h3>
          <p className="text-base sm:text-lg md:text-xl lg:text-xl text-gray-700 leading-relaxed">
            Kami mengoperasikan fasilitas penyamakan kulit modern di Tangerang,
            Indonesia, serta Vietnam. Fasilitas ini dilengkapi teknologi terbaru
            untuk menghasilkan produk berkualitas tinggi dengan efisiensi dan
            keberlanjutan.
          </p>
        </div>

        {/* Produk */}
        <div>
          <h3 className="text-xl md:text-2xl font-semibold text-gray-800 mb-2">Produk</h3>
          <p className="text-base sm:text-lg md:text-xl lg:text-xl text-gray-700 leading-relaxed">
            Fokus utama kami adalah{" "}
            <span className="font-semibold">
              PU splits berbasis water-based, suede split, dan full-grain leather
            </span>
            . Produk ini banyak digunakan oleh brand global di sektor sepatu, tas,
            serta fashion premium.
          </p>
        </div>

        {/* Sertifikasi */}
        <div>
          <h3 className="text-xl md:text-2xl font-semibold text-gray-800 mb-2">Sertifikasi</h3>
          <p className="text-base sm:text-lg md:text-xl lg:text-xl text-gray-700 leading-relaxed">
            PT Youngil Leather Indonesia telah meraih{" "}
            <span className="font-semibold">sertifikasi Gold dari Leather Working Group (LWG)</span>,
            pengakuan internasional atas praktik lingkungan dan sosial yang berkelanjutan.
            Sertifikasi ini telah diperoleh sejak 2011 dan berlaku hingga kini.
          </p>
        </div>

        {/* Kinerja Finansial */}
        <div>
          <h3 className="text-xl md:text-2xl font-semibold text-gray-800 mb-2">Kinerja Finansial</h3>
          <p className="text-base sm:text-lg md:text-xl lg:text-xl text-gray-700 leading-relaxed">
            Perusahaan mencatat pertumbuhan positif, termasuk peningkatan penjualan
            bersih dan total aset. Kinerja stabil ini mencerminkan komitmen kami
            untuk terus berkembang serta menjaga kepercayaan mitra global.
          </p>
        </div>

        {/* Komitmen */}
        <div>
          <h3 className="text-xl md:text-2xl font-semibold text-gray-800 mb-2">Komitmen</h3>
          <p className="text-base sm:text-lg md:text-xl lg:text-xl text-gray-700 leading-relaxed">
            Dengan komitmen pada{" "}
            <span className="font-semibold">kualitas, keberlanjutan, dan inovasi</span>,
            kami percaya bahwa setiap produk kulit yang dihasilkan adalah cerminan
            dedikasi dan keahlian kami, sekaligus menghadirkan nilai terbaik bagi pelanggan.
          </p>
        </div>
      </div>
    </div>
  );
}
