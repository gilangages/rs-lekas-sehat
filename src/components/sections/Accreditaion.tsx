import { Icon } from "@iconify/react";

// Best Practice TypeScript: Gunakan interface
interface AccreditationItem {
  id: number;
  icon: string;
  label: string;
}

const accreditationData: AccreditationItem[] = [
  { id: 1, icon: 'ph:medal', label: 'Akreditasi KARS' },
  { id: 2, icon: 'ph:file-text', label: 'ISO 9001:2015' },
  { id: 3, icon: 'ph:shield', label: 'BPJS Kesehatan' },
  { id: 4, icon: 'ph:check-circle', label: 'Asuransi Partner' },
  { id: 5, icon: 'ph:star', label: 'Terakreditasi Paripurna' },
  { id: 6, icon: 'ph:certificate', label: 'JCI Certified' }
];

export default function Accreditation() {
  return (
    <section className="w-full py-16 px-6 md:px-12 lg:px-20 font-sans bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto flex flex-col items-center">

        {/* Title */}
        <h2 className="text-lg md:text-xl font-bold text-gray-500 mb-10 text-center">
          Terakreditasi & Tersertifikasi
        </h2>

        {/* Cards Container */}
        {/* Menggunakan CSS Grid agar presisi: 6 kolom (sebaris) di Laptop, 3 di Tablet, 2 di HP */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6 w-full max-w-6xl">
          {accreditationData.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 rounded-2xl w-full h-[140px] md:h-[160px] flex flex-col items-center justify-center p-3 sm:p-4 group"
            >
              {/* Icon Box */}
              <div className="bg-[#E6F4F1] group-hover:bg-[#00B289] transition-colors duration-300 w-12 h-12 md:w-16 md:h-16 rounded-2xl flex items-center justify-center mb-3 md:mb-4 flex-shrink-0">
                <Icon icon={item.icon} className="text-[#00B289] group-hover:text-white transition-colors duration-300 text-2xl md:text-3xl" />
              </div>

              {/* Label */}
              <span className="text-xs md:text-sm font-bold text-[#1A2B3C] text-center leading-tight">
                {item.label}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}