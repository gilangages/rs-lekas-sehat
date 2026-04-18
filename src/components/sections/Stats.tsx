import { Icon } from "@iconify/react";

// Best Practice TypeScript: Gunakan interface yang fleksibel
interface StatItem {
  id: number;
  value: string; // Menggunakan string karena ada teks seperti "+", "K+"
  label: string; // Teks deskripsi di bawah angka
  showStars?: boolean; // Bersifat opsional (hanya muncul kalau true)
}

const statsData: StatItem[] = [
  {
    id: 1,
    value: "4.9",
    label: "Rating Pasien",
    showStars: true
  },
  {
    id: 2,
    value: "15+",
    label: "Tahun Berpengalaman"
  },
  {
    id: 3,
    value: "50+",
    label: "Dokter Spesialis"
  },
  {
    id: 4,
    value: "100K+",
    label: "Pasien Terlayani"
  }
];

export default function Stats() {
  return (
    <section className="w-full py-16 md:py-20 px-6 md:px-12 lg:px-20 font-sans bg-gradient-to-r from-[#008F6F] to-[#00B289]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12 md:gap-8">
        
        {statsData.map((stat) => (
          <div key={stat.id} className="flex flex-col items-center text-center text-white">
            
            {/* Value */}
            <h3 className="text-5xl md:text-6xl font-bold mb-2 md:mb-3 tracking-tight">
              {stat.value}
            </h3>
            
            {/* Optional 5 Stars (Hanya dirender jika showStars = true) */}
            {stat.showStars && (
              <div className="flex gap-1.5 mb-2 md:mb-3">
                {[...Array(5)].map((_, i) => (
                  <Icon key={i} icon="ph:star-fill" className="text-white text-lg md:text-xl" />
                ))}
              </div>
            )}
            
            {/* Label */}
            <p className="text-white/90 text-sm md:text-base font-medium tracking-wide">
              {stat.label}
            </p>

          </div>
        ))}

      </div>
    </section>
  );
}