import { MessageCircle } from "lucide-react";
import Link from "next/link";

export default function CTA() {
  return (
    <section id="cta" className="py-24 lg:py-32 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-12 relative z-10">
        <div className="bg-slate-900 rounded-[2.5rem] p-8 sm:p-10 md:p-20 text-center text-white relative overflow-hidden shadow-2xl">
          {/* Subtle Glow Decor */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-600/30 rounded-full blur-[120px] -z-10 translate-x-1/3 -translate-y-1/3" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[120px] -z-10 -translate-x-1/3 translate-y-1/3" />
          
          <div className="max-w-3xl mx-auto space-y-10">
            <h2 className="text-4xl md:text-6xl font-bold leading-[1.1] tracking-tight">
              Siap Mengubah Ide Menjadi Sistem Digital Nyata?
            </h2>
            <p className="text-lg md:text-xl text-slate-300 leading-relaxed font-light">
              Diskusikan kebutuhan website, landing page, atau sistem operasional Anda bersama tim ahli kami. Kami siap memberikan solusi terbaik.
            </p>
            
            <div className="pt-6">
              <Link 
                href="https://wa.me/6281234567890" // Ganti dengan nomor asli nantinya
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-10 py-5 bg-white text-slate-900 hover:bg-primary-50 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-white/20"
              >
                <MessageCircle size={24} className="text-primary-600" />
                Konsultasi Gratis via WhatsApp
              </Link>
            </div>
            <p className="text-sm text-primary-200 mt-4">
              *Tanggapan cepat di hari kerja (09.00 - 17.00 WIB)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
