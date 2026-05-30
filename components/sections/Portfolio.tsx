import { ArrowUpRight, Monitor } from "lucide-react";
import Link from "next/link";

export default function Portfolio() {
  const portfolios = [
    {
      title: "EduManage",
      category: "Sistem Sekolah",
      image: "bg-slate-200", // Placeholder class
      desc: "Sistem Informasi Manajemen Terpadu untuk Sekolah Menengah."
    },
    {
      title: "UMKM POS",
      category: "Sistem Internal",
      image: "bg-slate-200",
      desc: "Aplikasi kasir dan inventori multi-cabang berbasis web."
    },
    {
      title: "TechCorp Profile",
      category: "Company Profile",
      image: "bg-slate-200",
      desc: "Website company profile dengan animasi interaktif untuk startup."
    }
  ];

  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <h2 className="text-primary-600 font-bold uppercase tracking-wider text-sm mb-2">Karya Kami</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
              Portofolio Proyek Pilihan
            </h3>
          </div>
          <Link 
            href="#cta" 
            className="inline-flex items-center gap-2 text-primary-600 font-semibold hover:text-primary-700 transition"
          >
            Mulai Proyek Anda <ArrowUpRight size={20} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolios.map((item, index) => (
            <div key={index} className="group cursor-pointer">
              <div className={`w-full aspect-[4/3] rounded-3xl ${item.image} mb-6 overflow-hidden relative border border-slate-100`}>
                {/* Fallback image placeholder */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400 font-medium bg-slate-50 gap-2">
                  <Monitor size={32} className="text-slate-300" />
                  <span className="text-sm">Preview {item.title}</span>
                </div>
                <div className="absolute inset-0 bg-primary-900/0 group-hover:bg-primary-900/10 transition-colors duration-300" />
              </div>
              <div>
                <div className="text-sm font-semibold text-primary-600 mb-2">{item.category}</div>
                <h4 className="text-2xl font-bold text-slate-900 mb-2 group-hover:text-primary-600 transition-colors">
                  {item.title}
                </h4>
                <p className="text-slate-600">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
