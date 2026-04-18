import Image from "next/image";
import { Icon } from "@iconify/react";
import Button from "@/components/ui/Button";

// Mengganti interface WhyChooseUsItem menjadi struktur yang lebih tepat,
// karena bagian ini bukan list card berulang, melainkan satu layout statis
// dengan daftar statistik (Stats) dan daftar keunggulan (Features).

interface StatItem {
  id: number;
  value: string;
  label: string;
}

interface FeatureItem {
  id: number;
  label: string;
}

const stats: StatItem[] = [
  { id: 1, value: "50+", label: "Dokter Ahli" },
  { id: 2, value: "99%", label: "Kepuasan Pasien" },
  { id: 3, value: "100K+", label: "Pasien Terlayani" },
];

const features: FeatureItem[] = [
  { id: 1, label: "Booking Online Mudah & Cepat" },
  { id: 2, label: "Dokter Spesialis Berpengalaman" },
  { id: 3, label: "Fasilitas Medis Lengkap & Modern" },
];

export default function WhyChooseUs() {
  return (
    <section className="w-full py-20 px-6 md:px-12 lg:px-20 bg-gradient-to-b from-white to-[#F0FDF8] font-sans overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* DESKTOP LAYOUT (Grid 2 Kolom) */}
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-20">

          {/* LEFT: Image Section (Disembunyikan di Mobile, Muncul di Desktop lg+) */}
          <div className="hidden lg:flex relative w-1/2 justify-center items-center">
            {/* Background Glow Effect */}
            <div className="absolute w-[400px] h-[400px] bg-[#00B289]/15 rounded-full blur-3xl -z-10"></div>

            {/* Main Circular Image */}
            <div className="relative w-[380px] h-[380px] xl:w-[460px] xl:h-[460px] rounded-full overflow-hidden border-[8px] border-white shadow-2xl z-10">
              <Image
                src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Dokter Profesional Lekas Sehat"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            {/* Floating Star (Green) */}
            <div className="absolute top-12 right-6 xl:right-10 bg-[#00B289] text-white p-3 xl:p-4 rounded-xl xl:rounded-2xl rotate-12 shadow-xl z-20 transition-transform hover:scale-110">
              <Icon icon="ph:star-fill" className="text-2xl xl:text-4xl" />
            </div>

            {/* Floating Heart (Blue) */}
            <div className="absolute bottom-12 left-6 xl:left-10 bg-[#007EA7] text-white p-3 xl:p-4 rounded-xl xl:rounded-2xl -rotate-12 shadow-xl z-20 transition-transform hover:scale-110">
              <Icon icon="ph:heart-fill" className="text-2xl xl:text-4xl" />
            </div>
          </div>

          {/* RIGHT: Content Section */}
          <div className="w-full lg:w-1/2 flex flex-col">

            {/* MOBILE: Compact Profile Style Header (Hanya muncul di Layar HP/Tablet) */}
            <div className="flex flex-col gap-3 lg:hidden mb-6">
              <div className="flex items-center gap-4">
                <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-[#00B289]/20 shadow-sm flex-shrink-0">
                  <Image
                    src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
                    alt="Dokter Profesional"
                    fill
                    sizes="(max-width: 768px) 80px, 80px"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col justify-center">
                  <span className="text-[#00B289] font-extrabold text-[10px] sm:text-xs tracking-widest uppercase mb-1">
                    Kenapa Pilih Kami
                  </span>
                  <h2 className="text-lg sm:text-xl font-extrabold text-[#1A2B3C] leading-tight">
                    Keunggulan Layanan Kami:
                  </h2>
                </div>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#00B289] leading-tight">
                Kesehatan Terbaik untuk Anda
              </h2>
            </div>

            {/* DESKTOP: Standard Header */}
            <div className="hidden lg:block mb-6">
              <span className="text-[#00B289] font-extrabold text-xs tracking-widest uppercase mb-3 block">
                Kenapa Pilih Kami
              </span>
              <h2 className="text-4xl xl:text-[42px] font-extrabold text-[#1A2B3C] leading-[1.15]">
                Keunggulan Layanan Kami: <br />
                <span className="text-[#00B289]">Kesehatan Terbaik untuk Anda</span>
              </h2>
            </div>

            {/* Description */}
            <p className="text-gray-500 text-sm md:text-base leading-relaxed mb-8">
              Kami berkomitmen memberikan pelayanan kesehatan terbaik dengan dokter berpengalaman, fasilitas modern, dan sistem booking yang mudah.
            </p>

            {/* Stats */}
            <div className="flex items-center justify-between lg:justify-start lg:gap-16 border-b border-gray-100 pb-8 mb-8">
              {stats.map((stat) => (
                <div key={stat.id} className="text-center lg:text-left">
                  <h3 className="text-2xl md:text-3xl font-extrabold text-[#00B289] mb-1">{stat.value}</h3>
                  <p className="text-[11px] md:text-sm text-gray-500 font-semibold">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Features (Checkmarks) */}
            <div className="flex flex-col gap-4 mb-10">
              {features.map((feature) => (
                <div key={feature.id} className="flex items-center gap-3">
                  <div className="bg-[#E6F4F1] p-1 rounded-full flex-shrink-0">
                    <Icon icon="ph:check-bold" className="text-[#00B289] text-base" />
                  </div>
                  <span className="text-sm md:text-base font-semibold text-[#1A2B3C]">{feature.label}</span>
                </div>
              ))}
            </div>

            {/* Button */}
            <div className="mt-4">
              <Button variant="primary" label="Booking Sekarang" iconRight="ph:caret-right-bold" />
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}