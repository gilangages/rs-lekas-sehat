"use client";

import { useState, useRef, useEffect } from "react";
import { Icon } from "@iconify/react";
import Image from "next/image";
import Button from "../ui/Button";

interface DoctorProfile {
  id: number;
  image: string;
  rating: number;
  reviews: number;
  name: string;
  specialtyId: string; // ID untuk filter
  specialisation: string;
  experience: string;
}

const doctorData: DoctorProfile[] = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviews: 127,
    name: 'Dr. Amanda Putri, Sp.JP',
    specialtyId: 'jantung',
    specialisation: 'Spesialis Jantung',
    experience: '15 Tahun'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    reviews: 103,
    name: 'Dr. Rizky Hartono, Sp.JP',
    specialtyId: 'jantung',
    specialisation: 'Spesialis Jantung',
    experience: '12 Tahun'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviews: 95,
    name: 'Dr. Sinta Maharani, Sp.JP',
    specialtyId: 'jantung',
    specialisation: 'Spesialis Jantung',
    experience: '10 Tahun'
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1594824406561-12f5ea98471b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    rating: 4.7,
    reviews: 84,
    name: 'Dr. Budi Santoso, Sp.S',
    specialtyId: 'saraf',
    specialisation: 'Spesialis Saraf',
    experience: '8 Tahun'
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    rating: 5.0,
    reviews: 210,
    name: 'Dr. Clara Anita, Sp.A',
    specialtyId: 'anak',
    specialisation: 'Spesialis Anak',
    experience: '20 Tahun'
  },
  {
    id: 6,
    image: 'https://images.unsplash.com/photo-1550831107-1553da8c8464?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    reviews: 156,
    name: 'Dr. Hendra Wijaya, Sp.M',
    specialtyId: 'mata',
    specialisation: 'Spesialis Mata',
    experience: '14 Tahun'
  },
  {
    id: 7,
    image: 'https://images.unsplash.com/photo-1622902046580-2b47f47f5471?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviews: 112,
    name: 'Dr. Farhan Kamil, Sp.OT',
    specialtyId: 'ortopedi',
    specialisation: 'Spesialis Ortopedi',
    experience: '11 Tahun'
  },
  {
    id: 8,
    image: 'https://images.unsplash.com/photo-1527613426401-41c9eece4120?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    rating: 4.7,
    reviews: 340,
    name: 'Dr. Dian Sastro, M.Ked',
    specialtyId: 'umum',
    specialisation: 'Dokter Umum',
    experience: '6 Tahun'
  }
];

interface Specialisation {
  id: string;
  icon: string;
  label: string;
}

const specialisationData: Specialisation[] = [
  { id: 'jantung', icon: 'ph:heartbeat', label: 'Spesialis Jantung' },
  { id: 'saraf', icon: 'ph:brain', label: 'Spesialis Saraf' },
  { id: 'anak', icon: 'ph:baby', label: 'Spesialis Anak' },
  { id: 'mata', icon: 'ph:eye', label: 'Spesialis Mata' },
  { id: 'ortopedi', icon: 'ph:bone', label: 'Spesialis Ortopedi' },
  { id: 'umum', icon: 'ph:stethoscope', label: 'Dokter Umum' },
];

export default function Doctor() {
  const [activeSpecialisation, setActiveSpecialisation] = useState('jantung');
  const [searchQuery, setSearchQuery] = useState('');
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Efek Samping: Auto-select spesialisasi saat mencari nama dokter
  useEffect(() => {
    if (searchQuery.trim() === '') return;

    const lowerQuery = searchQuery.toLowerCase();
    const matchedDoctors = doctorData.filter(doc => doc.name.toLowerCase().includes(lowerQuery));
    
    if (matchedDoctors.length > 0) {
      // Karena "Semua Spesialisasi" dihapus, kita otomatis memindahkan tab ke spesialisasi dari dokter pertama yang cocok dengan pencarian.
      setActiveSpecialisation(matchedDoctors[0].specialtyId);
    }
  }, [searchQuery]);

  // Logika Filter Utama: Filter dokter berdasarkan Tab Spesialisasi DAN Teks Pencarian
  const filteredDoctors = doctorData.filter((doc) => {
    const matchSpecialty = doc.specialtyId === activeSpecialisation;
    const matchSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchSpecialty && matchSearch;
  });

  // Fungsi Slider Desktop
  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -320, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 320, behavior: 'smooth' });
    }
  };

  const hideScrollbar = "[&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]";

  return (
    <section id="dokter" className="bg-white w-full py-20 px-6 md:px-12 lg:px-20 font-sans">
      <div className="max-w-7xl mx-auto flex flex-col">

        {/* Header Section */}
        <div className="flex flex-col items-center text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1A2B3C] mb-4 tracking-tight">Dokter Spesialis Kami</h2>
          <p className="text-gray-500 mb-8">Pilih spesialisasi dan temukan dokter terbaik untuk Anda</p>

          {/* Search Bar (Live Update) */}
          <div className="relative w-full max-w-xl">
            <Icon icon="ph:magnifying-glass" className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama dokter..."
              className="w-full pl-12 pr-4 py-3.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00B289] focus:border-transparent shadow-sm transition-all"
            />
          </div>
        </div>

        {/* Content Body: Sidebar + Cards */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 mt-4">

          {/* KIRI/ATAS: Sidebar Spesialisasi */}
          <div className="w-full lg:w-1/4 flex-shrink-0">
            <div className="bg-gray-50/50 lg:bg-transparent rounded-2xl lg:rounded-none p-4 lg:p-0">
              <h3 className="text-base font-bold text-[#1A2B3C] mb-4 hidden lg:block">Pilih Spesialisasi</h3>

              {/* List Specialisations */}
              <div className={`flex lg:flex-col gap-3 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 snap-x ${hideScrollbar}`}>
                {specialisationData.map((spec) => {
                  const isActive = spec.id === activeSpecialisation;
                  return (
                    <button
                      key={spec.id}
                      onClick={() => {
                        setActiveSpecialisation(spec.id);
                        setSearchQuery(''); // Kosongkan pencarian jika ganti tab secara manual
                      }}
                      className={`snap-start flex-shrink-0 flex items-center justify-between px-5 py-3.5 rounded-xl border transition-all whitespace-nowrap lg:whitespace-normal text-left
                        ${isActive
                          ? 'bg-[#00B289] text-white border-[#00B289] shadow-md'
                          : 'bg-white text-gray-600 border-gray-200 hover:border-[#00B289] hover:text-[#00B289]'}`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon icon={spec.icon} className={`text-2xl ${isActive ? 'text-white' : 'text-[#00B289]'}`} />
                        <span className="font-semibold text-sm">{spec.label}</span>
                      </div>
                      {isActive && <Icon icon="ph:caret-right-bold" className="text-white hidden lg:block text-lg" />}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* KANAN/BAWAH: Doctor Cards */}
          <div className="w-full lg:w-3/4 relative">

            {/* Jika tidak ada dokter yang cocok */}
            {filteredDoctors.length === 0 ? (
              <div className="w-full h-48 flex flex-col items-center justify-center text-gray-500 border-2 border-dashed border-gray-200 rounded-2xl">
                <Icon icon="ph:users-slash-light" className="text-4xl mb-2 text-gray-400" />
                <p>Dokter tidak ditemukan.</p>
              </div>
            ) : (
              <div ref={scrollContainerRef} className={`flex gap-6 overflow-x-auto pb-8 snap-x scroll-smooth ${hideScrollbar}`}>
                {filteredDoctors.map((doc) => (
                  <div key={doc.id} className="snap-start flex-shrink-0 w-[280px] md:w-[300px] bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col group">

                    {/* Image Section */}
                    <div className="relative w-full h-[260px] overflow-hidden">
                      <Image
                        src={doc.image}
                        alt={doc.name}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />

                      {/* Rating Badge */}
                      <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-lg flex items-center gap-1.5 shadow-sm">
                        <Icon icon="ph:star-fill" className="text-[#00B289] text-sm" />
                        <span className="font-bold text-sm text-gray-800">{doc.rating}</span>
                        <span className="text-xs text-gray-500">({doc.reviews})</span>
                      </div>
                    </div>

                    {/* Body Section */}
                    <div className="p-6 flex flex-col flex-1">
                      <h3 className="font-bold text-lg text-[#1A2B3C] mb-1">{doc.name}</h3>
                      <p className="text-[#00B289] text-sm font-semibold mb-2">{doc.specialisation}</p>
                      <p className="text-gray-500 text-sm mb-6">Pengalaman: {doc.experience}</p>

                      <div className="mt-auto w-full flex [&>*]:w-full">
                        <Button label="Booking Sekarang" href={`/booking/${doc.id}`} variant="primary" />
                      </div>
                    </div>

                  </div>
                ))}
              </div>
            )}

            {/* Desktop Navigation Arrows (Hanya tampil jika ada hasil dan di layar desktop lg) */}
            {filteredDoctors.length > 0 && (
              <>
                <button 
                  onClick={scrollLeft}
                  className="hidden lg:flex absolute top-[40%] -left-5 w-10 h-10 bg-white rounded-full items-center justify-center shadow-lg border border-gray-100 text-gray-600 hover:text-[#00B289] z-10 transition-colors"
                >
                  <Icon icon="ph:caret-left-bold" />
                </button>
                <button 
                  onClick={scrollRight}
                  className="hidden lg:flex absolute top-[40%] -right-5 w-10 h-10 bg-white rounded-full items-center justify-center shadow-lg border border-gray-100 text-gray-600 hover:text-[#00B289] z-10 transition-colors"
                >
                  <Icon icon="ph:caret-right-bold" />
                </button>
              </>
            )}

          </div>

        </div>
      </div>
    </section>
  );
}