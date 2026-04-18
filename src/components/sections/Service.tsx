import { Icon } from "@iconify/react";
import Image from "next/image";
import Button from "../ui/Button";

// Best Practice TypeScript: Gunakan interface
interface ServiceItem {
  id: number;
  icon: string;
  title: string; // Tambahan: tadinya belum ada title/label di interfacemu
  description: string;
}

const services: ServiceItem[] = [
  {
    id: 1,
    icon: 'ph:stethoscope',
    title: 'Konsultasi Umum',
    description: 'Pemeriksaan kesehatan rutin dan konsultasi medis'
  },
  {
    id: 2,
    icon: 'ph:heartbeat',
    title: 'Spesialis Jantung',
    description: 'Perawatan dan pemeriksaan kesehatan jantung'
  },
  {
    id: 3,
    icon: 'ph:brain',
    title: 'Spesialis Saraf',
    description: 'Diagnosis dan perawatan gangguan saraf'
  },
  {
    id: 4,
    icon: 'ph:baby',
    title: 'Anak & Kandungan',
    description: 'Layanan kesehatan ibu hamil dan anak'
  }
];

export default function Service() {
  return (
    <section id="layanan" className="bg-white w-full py-24 px-6 md:px-12 lg:px-20 font-sans">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-20 items-center lg:items-start">

        {/* KIRI: Daftar Layanan & Header */}
        <div className="w-full lg:w-1/2 flex flex-col">

          {/* Header */}
          <div className="mb-10 text-center lg:text-left">
            <p className="text-[#00B289] text-xs md:text-sm font-bold tracking-widest uppercase mb-3">Layanan Kami</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#1A2B3C] mb-4 tracking-tight leading-snug">
              Fasilitas Kesehatan Terlengkap
            </h2>
            <p className="text-gray-500 leading-relaxed max-w-lg mx-auto lg:mx-0">
              Kami menyediakan berbagai layanan kesehatan profesional dengan tim medis terbaik dan peralatan modern
            </p>
          </div>

          {/* Service List */}
          <div className="flex flex-col gap-4 mb-10">
            {services.map((item) => (
              <div key={item.id} className="bg-[#F8FAFC] hover:bg-gray-100 transition-colors rounded-2xl p-4 md:p-5 flex items-center gap-5">
                {/* Icon Box */}
                <div className="bg-white border border-gray-100 shadow-sm w-14 h-14 md:w-16 md:h-16 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon icon={item.icon} className="text-[#00B289] text-2xl md:text-3xl" />
                </div>
                {/* Text */}
                <div>
                  <h3 className="font-bold text-[#1A2B3C] text-lg mb-1">{item.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Button Lihat Semua */}
          <div className="self-center lg:self-start">
            {/* Memanggil komponen ui/Button */}
            <Button
              label="Lihat Semua Layanan"
              variant="primary"
              iconRight="ph:caret-right-bold"
            />
          </div>

        </div>

        {/* KANAN: Gambar & Jam Operasional */}
        <div className="w-full lg:w-1/2 relative mt-12 lg:mt-36 flex justify-center">

          {/* Gambar Utama */}
          <div className="relative w-full max-w-lg lg:max-w-full aspect-[5/3] lg:aspect-[16/10] rounded-2xl overflow-hidden shadow-xl">
            <Image
              src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Fasilitas Kesehatan"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          {/* Floating Box: Jam Operasional */}
          <div className="absolute -bottom-6 md:-bottom-10 lg:-bottom-8 right-0 md:right-4 lg:right-0 bg-[#02493E] text-white p-6 md:p-8 rounded-3xl shadow-2xl w-[90%] sm:w-[320px] max-w-sm border border-white/10">
            <div className="flex items-center gap-3 mb-6">
              <Icon icon="ph:clock" className="text-2xl text-[#00B289]" />
              <h3 className="font-bold text-lg">Jam Operasional</h3>
            </div>

            <div className="flex flex-col gap-4 text-sm md:text-base">
              <div className="flex justify-between items-center border-b border-white/10 pb-3">
                <span className="text-gray-300">Senin - Jumat</span>
                <span className="font-semibold">08:00 - 20:00</span>
              </div>
              <div className="flex justify-between items-center border-b border-white/10 pb-3">
                <span className="text-gray-300">Sabtu</span>
                <span className="font-semibold">08:00 - 16:00</span>
              </div>
              <div className="flex justify-between items-center border-b border-white/10 pb-3">
                <span className="text-gray-300">Minggu</span>
                <span className="font-semibold">08:00 - 14:00</span>
              </div>
              <div className="flex justify-between items-center pt-1">
                <span className="text-gray-300">IGD</span>
                <span className="font-bold text-[#00B289]">24 Jam</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}