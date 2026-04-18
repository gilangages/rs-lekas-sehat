import Link from "next/link";
import { MouseEventHandler } from "react";
import { Icon } from "@iconify/react"; // Import Iconify

// Best Practice TypeScript: Gunakan interface
interface ButtonProps {
  label: string;
  href?: string; // Diubah menjadi opsional (menggunakan tanda ?)
  onClick?: MouseEventHandler<HTMLButtonElement>; // Menambahkan tipe onClick
  variant: 'primary' | 'secondary';
  type?: 'button' | 'submit' | 'reset'; // Berguna jika tombol ada di dalam form
  iconRight?: string; // Tambahan untuk memunculkan ikon di sebelah kanan
}

export default function Button({ label, href, onClick, variant, type = 'button', iconRight }: ButtonProps) {
  // Base styling untuk kedua tipe button
  // Menggunakan inline-flex agar tombol tidak melebar penuh ketika berada di dalam container flex-col
  const baseStyle = "px-6 py-3 rounded-lg font-medium transition-all duration-200 shadow-sm inline-flex items-center justify-center gap-2";
  
  // Specific styling berdasarkan variant
  const styles = {
    primary: "bg-[#00B289] text-white hover:bg-[#009b77] hover:shadow-md",
    secondary: "bg-[#E6F4F1] text-[#0a3b32] hover:bg-[#d5ebe7] border border-transparent"
  };

  const className = `${baseStyle} ${styles[variant]}`;

  // Jika props 'href' diberikan, maka render komponen <Link> (untuk pindah halaman)
  if (href) {
    return (
      <Link href={href} className={className}>
        <span>{label}</span>
        {iconRight && <Icon icon={iconRight} className="text-xl" />}
      </Link>
    );
  }

  // Jika props 'href' tidak diberikan, maka render tag <button> asli (untuk klik biasa/submit)
  return (
    <button type={type} onClick={onClick} className={className}>
      <span>{label}</span>
      {iconRight && <Icon icon={iconRight} className="text-xl" />}
    </button>
  );
}


