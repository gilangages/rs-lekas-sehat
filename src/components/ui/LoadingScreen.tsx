"use client";

import { useState, useEffect } from "react";
import { Icon } from "@iconify/react";

export default function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    // Karena animasi per huruf lebih lama, waktu tunggu diperpanjang menjadi 3.5 detik
    const fadeTimer = setTimeout(() => {
      setIsFading(true);
    }, 3500);

    // Menghancurkan komponen (unmount) sepenuhnya setelah animasi selesai
    const removeTimer = setTimeout(() => {
      setIsLoading(false);
    }, 4200);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!isLoading) return null;

  // Data kata-kata untuk dipecah per huruf
  const words = [
    { text: "RS", color: "text-white" },
    { text: "Lekas", color: "text-[#00B289]" },
    { text: "Sehat", color: "text-white" }
  ];

  // Arah animasi terbang untuk variasi
  const animations = ['animate-fly-left', 'animate-fly-bottom', 'animate-fly-right', 'animate-fly-top'];

  return (
    <div 
      className={`fixed inset-0 z-[100] bg-[#02493E] flex flex-col items-center justify-center transition-all duration-700 ease-in-out
      ${isFading ? 'opacity-0 translate-y-[-100%]' : 'opacity-100 translate-y-0'}`}
    >
      {/* Definisi Animasi Murni (CSS Keyframes) */}
      <style>{`
        @keyframes dropIn {
          0% { transform: translateY(-300px) scale(0.2); opacity: 0; }
          50% { transform: translateY(30px) scale(1.1); opacity: 1; }
          70% { transform: translateY(-10px) scale(0.95); opacity: 1; }
          100% { transform: translateY(0) scale(1); opacity: 1; }
        }
        
        @keyframes flySpinLeft {
          0% { transform: translate(-400px, -300px) rotate(-1080deg) scale(0.1); opacity: 0; }
          100% { transform: translate(0, 0) rotate(0deg) scale(1); opacity: 1; }
        }
        
        @keyframes flySpinRight {
          0% { transform: translate(400px, -300px) rotate(1080deg) scale(0.1); opacity: 0; }
          100% { transform: translate(0, 0) rotate(0deg) scale(1); opacity: 1; }
        }
        
        @keyframes flySpinBottom {
          0% { transform: translate(0, 400px) rotate(720deg) scale(0.1); opacity: 0; }
          100% { transform: translate(0, 0) rotate(0deg) scale(1); opacity: 1; }
        }

        @keyframes flySpinTop {
          0% { transform: translate(200px, -400px) rotate(-720deg) scale(0.1); opacity: 0; }
          100% { transform: translate(0, 0) rotate(0deg) scale(1); opacity: 1; }
        }
        
        @keyframes pulseGlow {
          0%, 100% { filter: drop-shadow(0 0 20px rgba(0, 178, 137, 0.4)); }
          50% { filter: drop-shadow(0 0 40px rgba(0, 178, 137, 0.9)); }
        }

        @keyframes revealEkg {
          0% { clip-path: inset(0 100% 0 0); }
          100% { clip-path: inset(0 0 0 0); }
        }

        @keyframes fadeIn {
          to { opacity: 1; }
        }

        .animate-drop-icon {
          animation: dropIn 1s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
        
        .animate-fly-left { animation: flySpinLeft 1s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; opacity: 0; }
        .animate-fly-bottom { animation: flySpinBottom 1s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; opacity: 0; }
        .animate-fly-right { animation: flySpinRight 1s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; opacity: 0; }
        .animate-fly-top { animation: flySpinTop 1s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; opacity: 0; }
        
        .ekg-active {
          clip-path: inset(0 100% 0 0);
          animation: revealEkg 1.8s linear forwards;
          animation-delay: 1.6s;
        }

        .animate-show-ekg {
          animation: fadeIn 0.1s forwards;
          animation-delay: 1.6s; /* Muncul setelah teks selesai menyatu */
        }
        
        .animate-glow-container {
          animation: pulseGlow 2s infinite ease-in-out;
        }
      `}</style>

      <div className="flex flex-col items-center gap-6 animate-glow-container overflow-visible p-10">
        
        {/* Ikon yang jatuh dari atas */}
        <div className="animate-drop-icon bg-[#00B289] text-white p-5 rounded-[2rem] flex items-center justify-center shadow-[0_10px_40px_rgba(0,178,137,0.5)]">
          <Icon icon="ph:heart-bold" className="text-7xl" />
        </div>

        {/* Teks yang terbang menyatu PER HURUF */}
        <div className="flex gap-3 md:gap-4 text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mt-4">
          {words.map((wordObj, wIdx) => (
            <div key={wIdx} className={`flex ${wordObj.color}`}>
              {wordObj.text.split("").map((char, cIdx) => {
                // Menghitung indeks global (total ada 12 huruf: RS Lekas Sehat)
                const globalIndex = wIdx === 0 ? cIdx : (wIdx === 1 ? 2 + cIdx : 7 + cIdx);
                
                // Menghitung delay: mulai dari 0.4s, lalu bertambah 0.1s untuk setiap huruf berikutnya
                const delay = 0.4 + (globalIndex * 0.1);
                
                // Animasi terbang akan bergantian arah (kiri, bawah, kanan, atas) sesuai indeksnya
                const animClass = animations[globalIndex % 4];

                return (
                  <span 
                    key={cIdx} 
                    className={`inline-block ${animClass}`}
                    style={{ animationDelay: `${delay}s` }}
                  >
                    {char}
                  </span>
                );
              })}
            </div>
          ))}
        </div>
        
        {/* Garis Detak Jantung EKG sebagai Progress Bar */}
        <div className="relative w-64 md:w-96 h-12 mt-2 opacity-0 animate-show-ekg">
          {/* Latar Belakang Garis (Pudar) */}
          <svg viewBox="0 0 500 100" className="absolute inset-0 w-full h-full opacity-20">
            <polyline 
              fill="none" 
              stroke="#00B289" 
              strokeWidth="5" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              points="0,50 150,50 160,30 175,80 190,10 205,60 215,50 300,50 310,30 325,80 340,10 355,60 365,50 500,50" 
            />
          </svg>

          {/* Garis Aktif (Pengisi) */}
          <svg viewBox="0 0 500 100" className="absolute inset-0 w-full h-full ekg-active">
            <polyline 
              fill="none" 
              stroke="#00B289" 
              strokeWidth="5" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              points="0,50 150,50 160,30 175,80 190,10 205,60 215,50 300,50 310,30 325,80 340,10 355,60 365,50 500,50" 
              style={{ filter: "drop-shadow(0 0 6px #00B289)" }}
            />
          </svg>
        </div>

      </div>
    </div>
  );
}
