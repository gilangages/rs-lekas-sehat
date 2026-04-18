"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";

// Best Practice TypeScript:
interface NavLink {
  label: string;
  href: string;
}

const navLinks: NavLink[] = [
  { label: 'Layanan', href: "#layanan" },
  { label: 'Dokter', href: "#dokter" },
  { label: 'Testimoni', href: "#testimoni" },
  { label: 'FAQ', href: "#faq" },
];

// Best Practice TypeScript:
interface TopContact {
  icon: string;
  text: string;
  href?: string; // Tambahkan opsional href untuk link yang bisa diklik
}

const topContacts: TopContact[] = [
  { icon: 'ph:phone', text: '(021) 1234-5678' },
  // Menambahkan link WhatsApp langsung ke wa.me dengan target tab baru
  { icon: 'mdi:whatsapp', text: 'WhatsApp', href: 'https://wa.me/6281234567890' },
];

export default function Navbar() {
  // State untuk melacak apakah menu mobile sedang terbuka atau tertutup
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Top Navbar */}
      <div className="bg-[#02493E] text-white py-2 px-6 md:px-12 lg:px-20 text-xs md:text-sm flex justify-end items-center gap-6">
        {topContacts.map((contact, index) => {
          // Jika kontak memiliki href (seperti WhatsApp), jadikan tag <a>
          if (contact.href) {
            return (
              <a
                key={index}
                href={contact.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#00B289] transition-colors"
              >
                <Icon icon={contact.icon} className="text-base" />
                <span className="font-light tracking-wide">{contact.text}</span>
              </a>
            );
          }

          // Jika tidak ada href (seperti nomor telpon biasa), jadikan div biasa
          return (
            <div key={index} className="flex items-center gap-2">
              <Icon icon={contact.icon} className="text-base" />
              <span className="font-light tracking-wide">{contact.text}</span>
            </div>
          );
        })}
      </div>

      {/* Main Navbar */}
      <header className="sticky top-0 z-50 bg-white shadow-sm w-full">
        <div className="py-2.5 px-6 md:px-12 lg:px-20 flex justify-between items-center relative z-50 bg-white">

          {/* Brand / Logo */}
          <div className="flex items-center gap-3">
            <div className="bg-[#00B289] text-white p-2 rounded-xl flex items-center justify-center">
              <Icon icon="ph:heart-bold" className="text-2xl" />
            </div>
            <span className="font-bold text-xl text-[#2D3748] tracking-tight">
              RS Lekas Sehat
            </span>
          </div>

          {/* Hamburger Menu Button (Hanya Muncul di Layar HP) */}
          <button
            className="md:hidden text-3xl text-[#1A2B3C] focus:outline-none"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            <Icon icon={isMobileMenuOpen ? "ph:x-bold" : "ph:list-bold"} />
          </button>

          {/* Desktop Navigation & Actions (Disembunyikan di Layar HP) */}
          <div className="hidden md:flex items-center gap-8">
            {/* Navigation Links */}
            <nav className="flex items-center gap-8">
              {navLinks.map((link, index) => (
                <Link
                  key={index}
                  href={link.href}
                  className="text-gray-500 font-medium hover:text-[#00B289] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Action Buttons */}
            <div className="flex items-center gap-6 ml-4">
              <button
                className="text-gray-500 font-medium hover:text-[#00B289] transition-colors"
              >
                Register
              </button>
              <button
                className="bg-[#00B289] text-white rounded-lg px-6 py-2 font-medium hover:bg-[#009b77] transition-shadow hover:shadow-md"
              >
                Login
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown (Membuka ke Bawah di Layar HP) */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 flex flex-col px-6 py-6 transition-all duration-300">
            <nav className="flex flex-col gap-2 mb-8">
              {navLinks.map((link, index) => (
                <Link
                  key={index}
                  href={link.href}
                  className="text-gray-600 font-semibold text-lg py-3 border-b border-gray-50 hover:text-[#00B289] transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)} // Tutup menu saat link diklik
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Mobile Action Buttons */}
            <div className="flex flex-col gap-3">
              <Link
                href='/login'
                className="w-full text-center bg-[#00B289] text-white rounded-lg py-3 font-semibold hover:bg-[#009b77] transition-shadow shadow-sm"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Login
              </Link>
              <Link
                href='/register'
                className="w-full text-center text-[#00B289] font-semibold border-2 border-[#00B289] rounded-lg py-3 hover:bg-[#00B289] hover:text-white transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Register
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
