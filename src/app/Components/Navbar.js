"use client";
import { useState } from "react";
import Image from "next/image"; // ✅ import komponen Image dari Next.js

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <a href="#home" className="flex items-center">
            <Image
              src="/logo.png" // ganti sesuai path logo kamu di folder public/
              alt="Logo"
              width={60}       // sesuaikan ukuran
              height={60}
              className="mr-2"
            />
            {/* <span className="text-xl font-bold text-blue-600">MyBrand</span> */}
          </a>

          {/* Menu Desktop */}
          <div className="hidden md:flex space-x-8">
            <a href="#home" className="text-gray-700 hover:text-blue-600 transition">
              Home
            </a>
            <a href="#about" className="text-gray-700 hover:text-blue-600 transition">
              About
            </a>
            <a href="#gallery" className="text-gray-700 hover:text-blue-600 transition">
              Gallery
            </a>
            <a href="#contact" className="text-gray-700 hover:text-blue-600 transition">
              Contact
            </a>
          </div>

          {/* Hamburger Menu (Mobile) */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-blue-600 focus:outline-none"
            >
              {isOpen ? (
                <span className="text-2xl">&times;</span> // ✕ icon
              ) : (
                <span className="text-2xl">&#9776;</span> // ☰ icon
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-lg animate-slide-down">
          <a
            href="#home"
            className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600"
            onClick={() => setIsOpen(false)}
          >
            Home
          </a>
          <a
            href="#about"
            className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600"
            onClick={() => setIsOpen(false)}
          >
            About
          </a>
          <a
            href="#gallery"
            className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600"
            onClick={() => setIsOpen(false)}
          >
            Gallery
          </a>
          <a
            href="#contact"
            className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600"
            onClick={() => setIsOpen(false)}
          >
            Contact
          </a>
        </div>
      )}
    </nav>
  );
}
