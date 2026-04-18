import Link from "next/link";
import { Icon } from "@iconify/react";

// Best Practice TypeScript:
// Daripada membuat satu interface FooterData yang kurang deskriptif,
// kita pecah menjadi 3 interface berbeda karena strukturnya juga berbeda.
interface FooterLink {
  label: string;
  href: string;
}

interface ContactInfo {
  icon: string;
  text: string;
}

interface SocialLink {
  icon: string;
  href: string;
}

// Data List Layanan
const layananLinks: FooterLink[] = [
  { label: "IGD 24 Jam", href: "#" },
  { label: "Rawat Inap", href: "#" },
  { label: "Rawat Jalan", href: "#" },
  { label: "Medical Check Up", href: "#" },
];

// Data List Informasi
const informasiLinks: FooterLink[] = [
  { label: "Tentang Kami", href: "#" },
  { label: "Dokter Kami", href: "#" },
  { label: "Fasilitas", href: "#" },
  { label: "Artikel Kesehatan", href: "#" },
];

// Data Kontak (Alamat & Telepon)
const kontakInfo: ContactInfo[] = [
  {
    icon: "ph:map-pin",
    text: "Jl. Kesehatan Raya No. 123,\nJakarta Selatan 12345"
  },
  {
    icon: "ph:phone",
    text: "(021) 1234-5678"
  },
];

// Data Media Sosial
const socialLinks: SocialLink[] = [
  { icon: "ph:instagram-logo", href: "#" },
  { icon: "ph:facebook-logo", href: "#" },
  { icon: "ph:youtube-logo", href: "#" },
];

export default function Footer() {
  return (
    <footer className="w-full bg-[#111928] text-white pt-16 pb-8 px-6 md:px-12 lg:px-20 font-sans">
      <div className="max-w-7xl mx-auto">

        {/* Top Section: Grid (4 Kolom di Laptop, 2 di Tablet, 1 di HP) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-16 lg:gap-12 mb-16">

          {/* Kolom 1: Brand & Deskripsi */}
          <div className="flex flex-col gap-4 lg:pr-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-[#00B289] text-white p-2 rounded-xl flex items-center justify-center">
                <Icon icon="ph:heart" className="text-2xl" />
              </div>
              <span className="font-extrabold text-xl tracking-tight">RS Lekas Sehat</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Rumah sakit terpercaya dengan sistem booking online untuk kemudahan Anda.
            </p>
          </div>

          {/* Kolom 2: Layanan */}
          <div className="flex flex-col gap-4">
            <h4 className="font-bold text-lg mb-2">Layanan</h4>
            <ul className="flex flex-col gap-3">
              {layananLinks.map((link, index) => (
                <li key={index}>
                  <Link href={link.href} className="text-gray-400 hover:text-[#00B289] transition-colors text-sm font-medium">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolom 3: Informasi */}
          <div className="flex flex-col gap-4">
            <h4 className="font-bold text-lg mb-2">Informasi</h4>
            <ul className="flex flex-col gap-3">
              {informasiLinks.map((link, index) => (
                <li key={index}>
                  <Link href={link.href} className="text-gray-400 hover:text-[#00B289] transition-colors text-sm font-medium">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolom 4: Alamat & Social Media */}
          <div className="flex flex-col gap-4">
            <h4 className="font-bold text-lg mb-2">Alamat</h4>
            <div className="flex flex-col gap-4 mb-4">
              {kontakInfo.map((info, index) => (
                <div key={index} className="flex items-start gap-3 text-gray-400 text-sm">
                  <Icon icon={info.icon} className="text-[#00B289] text-lg flex-shrink-0 mt-0.5" />
                  <span className="leading-relaxed whitespace-pre-line">{info.text}</span>
                </div>
              ))}
            </div>

            <h4 className="font-bold text-sm text-gray-500 mb-1">Ikuti Kami</h4>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="bg-[#1F2A37] p-2.5 rounded-lg text-gray-400 hover:bg-[#00B289] hover:text-white transition-all duration-300"
                  aria-label="Social Media"
                >
                  <Icon icon={social.icon} className="text-xl" />
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom Section: Copyright */}
        <div className="pt-8 border-t border-gray-800 flex flex-col items-center justify-center text-center">
          <p className="text-gray-500 text-sm font-medium">
            © 2026 RS Lekas Sehat. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}