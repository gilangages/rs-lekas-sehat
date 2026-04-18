"use client"; // Diperlukan karena kita menggunakan state untuk buka-tutup akordion

import { useState } from "react";
import { Icon } from "@iconify/react";

// Best Practice TypeScript: Gunakan interface
interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    id: 1,
    question: "Bagaimana cara membuat janji temu?",
    answer: "Anda dapat membuat janji temu melalui website kami dengan menekan tombol 'Booking Sekarang', atau langsung menghubungi customer service kami via WhatsApp maupun telepon."
  },
  {
    id: 2,
    question: "Apakah bisa membatalkan atau mengubah jadwal?",
    answer: "Tentu. Pembatalan atau perubahan jadwal dapat dilakukan maksimal 24 jam sebelum waktu pemeriksaan yang telah ditentukan tanpa dikenakan biaya tambahan."
  },
  {
    id: 3,
    question: "Apakah RS Lekas Sehat menerima BPJS?",
    answer: "Ya, kami menerima pasien BPJS Kesehatan untuk layanan tertentu. Harap membawa rujukan dari Faskes tingkat 1 Anda saat melakukan registrasi ulang di resepsionis."
  },
  {
    id: 4,
    question: "Bagaimana jika saya terlambat datang?",
    answer: "Jika Anda terlambat lebih dari 30 menit dari jadwal yang ditentukan, antrean Anda mungkin akan dipindahkan ke slot berikutnya sesuai ketersediaan dokter pada hari tersebut."
  },
  {
    id: 5,
    question: "Apakah ada biaya untuk booking online?",
    answer: "Tidak ada biaya tambahan untuk melakukan booking secara online. Sistem booking kami sepenuhnya gratis. Anda hanya membayar biaya layanan medis di rumah sakit."
  }
];

export default function Faq() {
  // State untuk menyimpan ID FAQ yang sedang terbuka (null jika semua tertutup)
  const [openId, setOpenId] = useState<number | null>(null);

  const toggleFaq = (id: number) => {
    // Jika FAQ yang diklik sudah terbuka, maka tutup. Jika belum, buka yang baru.
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="w-full py-24 px-6 md:px-12 lg:px-20 font-sans bg-[#F8FAFC]">
      <div className="max-w-3xl mx-auto flex flex-col items-center">

        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1A2B3C] mb-4 tracking-tight">Pertanyaan Umum</h2>
          <p className="text-gray-500">Temukan jawaban untuk pertanyaan yang sering diajukan</p>
        </div>

        {/* Accordion List */}
        <div className="w-full flex flex-col gap-4">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;

            return (
              <div
                key={faq.id}
                className={`bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-300 ${isOpen ? 'shadow-md border-[#00B289]/30' : 'hover:shadow-md'
                  }`}
              >
                {/* Header (Question) */}
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full text-left px-6 py-5 md:py-6 flex justify-between items-center gap-4 focus:outline-none"
                >
                  <span className={`font-semibold text-sm md:text-base transition-colors ${isOpen ? 'text-[#00B289]' : 'text-[#1A2B3C]'}`}>
                    {faq.question}
                  </span>
                  {/* Icon Panah (Berputar saat terbuka) */}
                  <div className={`flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-[#00B289]' : 'text-gray-400'}`}>
                    <Icon icon="ph:caret-down-bold" className="text-xl" />
                  </div>
                </button>

                {/* Body (Answer) - Animasi tinggi (height) mulus menggunakan teknik grid */}
                <div
                  className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-gray-500 text-sm md:text-base leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  );
}