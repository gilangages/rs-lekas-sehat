import { Icon } from "@iconify/react";
import Image from "next/image";

// Best Practice TypeScript: Gunakan interface
interface StepBooking {
  id: number;
  icon: string;
  label: string;
  description: string;
}

const stepsData: StepBooking[] = [
  {
    id: 1,
    icon: 'ph:user',
    label: 'Step 1: Pilih Dokter',
    description: 'Pilih dokter spesialis sesuai kebutuhan Anda dari daftar dokter kami'
  },
  {
    id: 2,
    icon: 'ph:calendar-blank',
    label: 'Step 2: Tentukan Jadwal',
    description: 'Pilih tanggal dan waktu yang tersedia sesuai kenyamanan Anda'
  },
  {
    id: 3,
    icon: 'ph:check-circle',
    label: 'Step 3: Konfirmasi Booking',
    description: 'Terima konfirmasi booking langsung via WhatsApp dan email'
  }
];

export default function HowToBooking() {
  return (
    <section className="bg-[#F4F9F8] w-full py-24 px-6 md:px-12 lg:px-20 font-sans flex flex-col items-center">
      
      {/* Header Section */}
      <div className="text-center max-w-2xl mb-12">
        <h2 className="text-3xl md:text-4xl font-extrabold text-[#1A2B3C] mb-4 tracking-tight">
          Booking Dokter dalam 3 Langkah Mudah
        </h2>
        <p className="text-gray-500 text-sm md:text-base leading-relaxed">
          Sistem online kami memudahkan Anda membuat janji temu dengan dokter spesialis. Ikuti langkah-langkah berikut dan dapatkan jadwal pasti.
        </p>
      </div>

      {/* Main Card Content */}
      <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 w-full max-w-5xl flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
        
        {/* KIRI: Gambar dengan Dekorasi */}
        <div className="relative w-full lg:w-1/2 flex justify-center">
          
          {/* Dekorasi Kiri Bawah (Lingkaran Biru Muda) */}
          <div className="absolute -bottom-4 -left-4 md:-bottom-6 md:-left-6 w-24 h-24 bg-[#D4ECE6] rounded-full z-0 opacity-80"></div>

          {/* Gambar Utama */}
          <div className="relative z-10 w-full aspect-[4/3] rounded-2xl overflow-hidden border-4 border-[#00B289] shadow-md">
            <Image 
              src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Booking Process" 
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>

          {/* Dekorasi Kiri Atas (Kotak/Bintang Teal) */}
          <div className="absolute -top-4 -left-4 md:-top-6 md:-left-6 z-20 bg-[#00B289] p-3 md:p-4 rounded-xl rotate-[-12deg] shadow-lg">
            <Icon icon="ph:star-fill" className="text-white text-xl md:text-2xl" />
          </div>

        </div>

        {/* KANAN: Daftar Langkah-Langkah */}
        <div className="w-full lg:w-1/2 flex flex-col gap-8 md:gap-10">
          {stepsData.map((step) => (
            <div key={step.id} className="flex gap-5 md:gap-6">
              
              {/* Icon Bulat */}
              <div className="flex-shrink-0">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#00B289] flex items-center justify-center shadow-md">
                  <Icon icon={step.icon} className="text-white text-2xl md:text-3xl" />
                </div>
              </div>

              {/* Teks Deskripsi */}
              <div className="flex flex-col justify-center">
                <h3 className="text-lg md:text-xl font-bold text-[#00B289] mb-1 tracking-tight">
                  {step.label}
                </h3>
                <p className="text-gray-500 text-sm md:text-base leading-relaxed">
                  {step.description}
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>

    </section>
  );
}