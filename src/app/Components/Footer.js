"use client";
import Image from "next/image";
import { FaInstagram, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 px-6 md:px-12 text-center md:text-left">
        
        {/* Logo + Nama Perusahaan (Gabung di Mobile) */}
        <div className="flex flex-col md:flex-col items-center md:items-start space-y-4">
          {/* Logo + Nama (horizontal hanya di mobile) */}
          <div className="flex items-center space-x-3 md:space-x-0 md:flex-col md:items-start">
            <Image
              src="/logo.png"
              alt="Youngil Logo"
              width={60}
              height={40}
              className="md:mb-2"
            />
            <div className="md:text-left text-center md:mt-0">
              <h3 className="font-bold text-lg text-white">
                PT Youngil Leather Indonesia
              </h3>
              <p className="text-sm italic mt-1">
                “Quality Leather for Global Innovation”
              </p>
            </div>
          </div>

          {/* Sosmed */}
          <div className="flex space-x-6 mt-4 md:mt-2">
            <a
              href="https://www.instagram.com/explore/locations/844192617/pt-youngil-leather-indonesia/"
              target="_blank"
              className="hover:text-pink-400"
            >
              <FaInstagram size={24} />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              className="hover:text-blue-400"
            >
              <FaTwitter size={24} />
            </a>
          </div>
        </div>

        {/* Menu */}
        <div>
          <h3 className="font-semibold text-white mb-3">Menu</h3>
          <ul className="space-y-2">
            <li><a href="#home" className="hover:text-white">Home</a></li>
            <li><a href="#about" className="hover:text-white">About</a></li>
            <li><a href="#gallery" className="hover:text-white">Gallery</a></li>
            <li><a href="#contact" className="hover:text-white">Contact</a></li>
          </ul>
        </div>

        {/* Alamat */}
        <div className="md:col-span-2">
          <h3 className="font-semibold text-white mb-3">Alamat</h3>
          <p className="text-sm leading-relaxed">
            Graha Balaraja Industrial Estate Kavling E3 & E5,<br />
            Desa Sukamurni, Kec. Balaraja<br />
            Kab. Tangerang, Prov. Banten<br />
            Indonesia
          </p>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-700 mt-10 pt-4 text-center text-sm">
        © {new Date().getFullYear()} Reserved | Yoga Bayu Aditya
      </div>
    </footer>
  );
}
