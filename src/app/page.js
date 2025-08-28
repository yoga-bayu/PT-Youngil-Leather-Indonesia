"use client";

import Link from "next/link";
import Navbar from "./Components/Navbar";
import { Birthstone } from "next/font/google";
import AboutPage from "./AboutSection";
import GalleryPage from "./GallerySection";
import ContactPage from "./ContactSection"
import Footer from "./Components/Footer";

// Import font Birthstone
const birthstone = Birthstone({
  subsets: ["latin"],
  weight: "400", // hanya ada 400 & 700
});

export default function HomePage() {
  return (
    <div>
      <Navbar />
      <section
        id="home"
        className="relative h-screen flex items-center justify-center text-center bg-cover bg-center"
        style={{ backgroundImage: "url('/cover.png')" }} // ganti dengan gambar di /public
      >
        {/* Overlay gelap biar teks lebih jelas */}
        <div className="absolute inset-0 "></div>

        {/* Content */}
        <div className="relative z-10 px-4 sm:px-6 lg:px-8 text-white">
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-4">
          Youngil Leather Indonesia
        </h1>
        <p className={`${birthstone.className} text-2xl sm:text-4xl md:text-4xl font-bold mb-4`}>
          Give the best Leather for global brands
        </p>
          {/* <Link
            href="/profile"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg shadow-md transition transform hover:scale-105"
          >
            Lihat Selengkapnya
          </Link> */}
        </div>
      </section>

      <section>
        <AboutPage />
      </section>

      <section>
        <GalleryPage />
      </section>

      <section>
        <ContactPage />
      </section>

      <Footer />
    </div>
  );
}
