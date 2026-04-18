import Button from "../ui/Button";
import { Icon } from "@iconify/react";
import Image from "next/image";

// Best Practice TypeScript: Menggunakan interface
interface HeroContent {
  badge: string;
  title1: string;
  title2: string;
  description: string;
}

const content: HeroContent = {
  badge: "RS Lekas Sehat - Layanan Terpercaya",
  title1: "Booking Dokter",
  title2: "Mudah & Cepat",
  description: "Booking dokter mudah dan cepat dengan sistem online RS Lekas Sehat. Tanpa antri, langsung dapat jadwal pasti.",
};

interface Feature {
  icon: string;
  text: string;
}

const features: Feature[] = [
  { icon: 'ph:clock', text: '24/7 Support' },
  { icon: 'ph:shield-check', text: 'Aman & Terpercaya' },
];

export default function Hero() {
  return (
    <section className="bg-[#F4F9F8] w-full min-h-[85vh] flex items-center px-6 md:px-12 lg:px-20 py-16 lg:py-0 font-sans">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-12 w-full">
        
        {/* KIRI: Konten Teks */}
        <div className="flex-1 flex flex-col items-start w-full">
          {/* Badge */}
          <div className="bg-[#E2F5F2] text-[#00B289] px-4 py-2 rounded-full text-xs md:text-sm font-medium tracking-wide mb-6">
            {content.badge}
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#1A2B3C] leading-tight tracking-tight">
            {content.title1} <br />
            <span className="text-[#00B289]">{content.title2}</span>
          </h1>

          {/* Description */}
          <p className="text-gray-500 mt-6 text-base md:text-lg max-w-lg leading-relaxed">
            {content.description}
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mt-10">
            <Button label="Mulai Booking" href="/register" variant="primary" />
            <Button label="Pelajari Lebih Lanjut" href="#about" variant="secondary" />
          </div>

          {/* Features */}
          <div className="flex items-center gap-8 mt-12 text-gray-500 font-medium">
            {features.map((item, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <Icon icon={item.icon} className="text-xl text-[#00B289]" />
                <span className="text-sm">{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* KANAN: Gambar & Floating Card */}
        <div className="flex-1 relative w-full flex justify-center lg:justify-end mt-10 lg:mt-0">
          {/* Main Image */}
          <div className="relative w-full max-w-lg aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
            <Image 
              src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Doctor Consultation" 
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover"
              priority
            />
          </div>

          {/* Floating Card */}
          <div className="absolute -left-2 lg:-left-12 bottom-6 bg-white p-4 md:p-5 rounded-2xl shadow-xl flex items-center gap-4 animate-bounce-slow">
            <div className="bg-[#00B289] text-white p-3 rounded-full flex items-center justify-center">
              <Icon icon="ph:users-three-fill" className="text-2xl md:text-3xl" />
            </div>
            <div>
              <div className="text-lg md:text-xl font-bold text-[#1A2B3C]">50K+</div>
              <div className="text-xs md:text-sm text-gray-500 font-medium leading-none mt-1">Pengguna Aktif</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}