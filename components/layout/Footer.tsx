import Link from "next/link";
import { Code, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-50 text-slate-600 pt-24 pb-12 border-t border-slate-200/60">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="space-y-6">
            <Link href="#home" className="flex items-center gap-2">
              <div className="bg-slate-900 p-2.5 rounded-xl text-white">
                <Code size={24} />
              </div>
              <span className="font-bold text-2xl text-slate-900 tracking-tight">
                Coding Studio
              </span>
            </Link>
            <p className="text-slate-500 leading-relaxed font-light">
              Software house terpercaya untuk solusi digital UMKM, sekolah, instansi, dan startup. Kami membangun website dan sistem dengan kode bersih dan performa tinggi.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-11 h-11 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-900 hover:text-white transition duration-300 text-slate-400">
                <Instagram size={20} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-11 h-11 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-900 hover:text-white transition duration-300 text-slate-400">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-slate-900 font-bold mb-6 text-lg">Layanan</h3>
            <ul className="space-y-4 font-light">
              <li><Link href="#" className="hover:text-primary-600 transition">Company Profile</Link></li>
              <li><Link href="#" className="hover:text-primary-600 transition">Landing Page</Link></li>
              <li><Link href="#" className="hover:text-primary-600 transition">Dashboard Admin</Link></li>
              <li><Link href="#" className="hover:text-primary-600 transition">Sistem Internal</Link></li>
              <li><Link href="#" className="hover:text-primary-600 transition">E-Commerce</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-slate-900 font-bold mb-6 text-lg">Perusahaan</h3>
            <ul className="space-y-4 font-light">
              <li><Link href="#about" className="hover:text-primary-600 transition">Tentang Kami</Link></li>
              <li><Link href="#portfolio" className="hover:text-primary-600 transition">Portofolio</Link></li>
              <li><Link href="#faq" className="hover:text-primary-600 transition">FAQ</Link></li>
              <li><Link href="#cta" className="hover:text-primary-600 transition">Kontak</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-slate-900 font-bold mb-6 text-lg">Hubungi Kami</h3>
            <ul className="space-y-4 font-light text-slate-500">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-slate-400 shrink-0 mt-0.5" />
                <span>Jl. Teknologi Digital No. 99, Jakarta, Indonesia</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-slate-400 shrink-0" />
                <span>+62 812 3456 7890</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-slate-400 shrink-0" />
                <span>halo@codingstudio.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-200/60 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-400 text-sm font-light">
          <p>&copy; {new Date().getFullYear()} Coding Studio Software house. Seluruh hak cipta dilindungi.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-slate-600 transition">Kebijakan Privasi</Link>
            <Link href="#" className="hover:text-slate-600 transition">Syarat & Ketentuan</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
