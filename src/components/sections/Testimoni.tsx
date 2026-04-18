"use client"; // Diperlukan karena kita menggunakan state

import { useState } from "react";
import { Icon } from "@iconify/react";
import Image from "next/image";

// Best Practice TypeScript: Gunakan interface
interface TestimonialItem {
  id: number;
  name: string;
  role: string;
  message: string;
  image: string;
  rating: number; // Menggunakan angka (misal 5)
}

// 12 Mock Data Testimoni
const testimonials: TestimonialItem[] = [
  { id: 1, name: "Bambang Hermawan", role: "Pasien", message: "Pelayanan sangat profesional, proses booking cepat. Dokternya juga ramah dan kompeten.", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80", rating: 5 },
  { id: 2, name: "Siti Aminah", role: "Pasien Anak", message: "Dokter anaknya sangat sabar. Ruang tunggunya juga sangat nyaman untuk anak-anak bermain.", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80", rating: 5 },
  { id: 3, name: "Budi Santoso", role: "Pasien Jantung", message: "Penanganan sangat cepat saat saya datang ke IGD. Terima kasih banyak untuk tim medis.", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80", rating: 5 },
  { id: 4, name: "Ratna Sari", role: "Pasien Kandungan", message: "Fasilitas USG sangat modern dan jelas. Penjelasan dari dokternya juga sangat detail.", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80", rating: 5 },
  { id: 5, name: "Agus Pratama", role: "Pasien Mata", message: "Operasi katarak ayah saya berjalan lancar tanpa hambatan. Perawatnya sangat informatif.", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80", rating: 5 },
  { id: 6, name: "Dewi Lestari", role: "Pasien Rawat Inap", message: "Perawatnya ramah-ramah dan cekatan. Kamar rawat inap bersih seperti di hotel.", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80", rating: 4 },
  { id: 7, name: "Hendra Wijaya", role: "Pasien Saraf", message: "Terapi rutin di sini menunjukkan hasil yang positif untuk saraf kejepit saya.", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80", rating: 5 },
  { id: 8, name: "Maya Indah", role: "Pasien", message: "Apoteknya lengkap dan pelayanannya cepat. Tidak perlu mengantri terlalu lama.", image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80", rating: 5 },
  { id: 9, name: "Reza Oktavian", role: "Pasien Ortopedi", message: "Pemulihan pasca operasi patah tulang ditangani oleh ahlinya. Luar biasa profesional.", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80", rating: 5 },
  { id: 10, name: "Lina Marlina", role: "Keluarga Pasien", message: "Rumah sakit terbaik di kota ini menurut saya. Fasilitas parkir juga luas.", image: "https://images.unsplash.com/photo-1554151228-14d9def656e4?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80", rating: 4 },
  { id: 11, name: "Kevin Sanjaya", role: "Pasien Umum", message: "Sistem antrian online dari website sangat membantu agar tidak lama menunggu di lobi.", image: "https://images.unsplash.com/photo-1552058544-e2bfd33006e4?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80", rating: 5 },
  { id: 12, name: "Tuti Herawati", role: "Pasien", message: "Makanan rumah sakitnya enak dan bergizi. Lingkungannya sangat asri untuk bersantai.", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80", rating: 5 }
];

export default function Testimoni() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false); // Untuk menahan animasi
  const [touchStart, setTouchStart] = useState(0); // Hanya untuk HP

  const totalItems = testimonials.length;

  // --- HANDLER UNTUK SWIPE DI HP SAJA ---
  const handleTouchStart = (clientX: number) => {
    setTouchStart(clientX);
    setIsHovered(true); // Pause animasi saat disentuh
  };

  const handleTouchEnd = (clientX: number) => {
    setIsHovered(false); // Lanjutkan animasi
    const diff = clientX - touchStart;
    const threshold = 50; // Minimal geser 50 pixel

    if (diff > threshold) {
      setActiveIndex((prev) => (prev === 0 ? totalItems - 1 : prev - 1));
    } else if (diff < -threshold) {
      setActiveIndex((prev) => (prev === totalItems - 1 ? 0 : prev + 1));
    }
  };

  return (
    <section id="testimoni" className="bg-white w-full py-20 px-4 md:px-12 lg:px-20 font-sans">
      {/* CSS Keyframes murni untuk animasi bar hijau dari kiri ke kanan */}
      <style>{`
        @keyframes fillProgress {
          0% { width: 0%; }
          100% { width: 100%; }
        }
      `}</style>

      <div className="max-w-4xl mx-auto flex flex-col items-center overflow-hidden">

        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1A2B3C] mb-4 tracking-tight">Testimoni Pasien</h2>
          <p className="text-gray-500">Apa kata pasien kami tentang layanan RS Lekas Sehat</p>
        </div>

        {/* Carousel Viewport */}
        <div
          className="w-full relative overflow-hidden rounded-3xl touch-pan-y"
          // Mouse Events (Laptop): Hentikan/Lanjutkan animasi, tapi HAPUS fungsi Drag
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          // Touch Events (HP): Pertahankan fungsi Swipe
          onTouchStart={(e) => handleTouchStart(e.touches[0].clientX)}
          onTouchEnd={(e) => handleTouchEnd(e.changedTouches[0].clientX)}
        >
          {/* Carousel Track */}
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {testimonials.map((item) => (
              <div
                key={item.id}
                className="w-full flex-shrink-0 bg-[#F8FAFC] p-8 md:p-14 flex flex-col items-center text-center relative shadow-sm min-h-[320px] justify-center"
              >
                {/* Stars */}
                <div className="flex gap-1.5 mb-6 md:mb-8">
                  {[...Array(item.rating)].map((_, i) => (
                    <Icon key={i} icon="ph:star-fill" className="text-[#00B289] text-xl md:text-2xl" />
                  ))}
                </div>

                {/* Message */}
                <p className="text-gray-600 text-base md:text-xl font-medium leading-relaxed mb-8 md:mb-10 max-w-2xl select-none">
                  "{item.message}"
                </p>

                {/* Profile */}
                <div className="flex items-center gap-4">
                  <div className="relative w-12 h-12 md:w-14 md:h-14 rounded-full overflow-hidden border-2 border-white shadow-sm flex-shrink-0">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 768px) 48px, 56px"
                      className="object-cover"
                      draggable={false}
                    />
                  </div>
                  <div className="text-left">
                    <h4 className="font-bold text-sm md:text-base text-[#1A2B3C] select-none">{item.name}</h4>
                    <p className="text-xs md:text-sm text-gray-500 select-none">{item.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Indicators (12 garis) */}
        {/* Ukuran garis dikecilkan di HP (w-3) agar bisa masuk semua dalam sebaris */}
        <div className="flex gap-1.5 md:gap-2 mt-8 md:mt-10 justify-center w-full px-2">
          {testimonials.map((_, index) => {
            const isActive = activeIndex === index;
            return (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                // Garis abu-abu transparan sebagai background rute (track) animasi
                className={`relative h-1.5 md:h-2 rounded-full overflow-hidden bg-gray-200 transition-all duration-300 ${isActive ? 'w-8 md:w-12' : 'w-3 md:w-6 hover:bg-gray-300'
                  }`}
                aria-label={`Go to testimonial ${index + 1}`}
              >
                {/* Garis Hijau yang Berjalan (Fill Progress) */}
                {isActive && (
                  <div
                    key={`fill-${activeIndex}`} // Penting: key agar animasi di-restart dari 0% setiap pindah
                    className="absolute top-0 left-0 h-full bg-[#00B289] rounded-full"
                    style={{
                      animation: 'fillProgress 4s linear forwards',
                      animationPlayState: isHovered ? 'paused' : 'running'
                    }}
                    onAnimationEnd={() => {
                      // Trigger pindah slide SECARA OTOMATIS setelah warna penuh sampai ujung
                      if (activeIndex === index) {
                        setActiveIndex((prev) => (prev === totalItems - 1 ? 0 : prev + 1));
                      }
                    }}
                  />
                )}
              </button>
            )
          })}
        </div>

      </div>
    </section>
  );
}