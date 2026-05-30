import Link from "next/link";
import { ArrowRight, Check, Rocket } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative pt-36 pb-24 lg:pt-56 lg:pb-40 overflow-hidden bg-white">
      {/* Premium Gradient Mesh Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary-50/80 via-white to-white -z-10" />
      <div className="absolute top-0 right-0 w-[800px] h-[600px] bg-primary-100/30 rounded-full blur-[100px] -z-10 translate-x-1/3 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-50/50 rounded-full blur-[100px] -z-10 -translate-x-1/3 translate-y-1/3" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 text-primary-700 font-medium text-sm border border-primary-100 mb-4 animate-fade-in">
            <Rocket size={16} />
            <span>Tingkatkan Bisnis Anda ke Level Digital</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-[1.1] tracking-tight">
            Solusi Digital Modern untuk <span className="text-primary-600 relative inline-block">
              Kesuksesan Bisnis
              <svg className="absolute -bottom-3 w-full h-4 text-primary-100/80 -z-10 left-0" viewBox="0 0 100 20" preserveAspectRatio="none">
                <path d="M0,15 Q50,25 100,15 L100,20 Q50,30 0,20 Z" fill="currentColor" />
              </svg>
            </span> Anda
          </h1>
          
          <p className="text-lg md:text-2xl text-slate-500 leading-relaxed max-w-3xl mx-auto font-light">
            Kami adalah software house terpercaya yang siap membangun website, landing page, dan sistem internal berkualitas tinggi.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 pt-8">
            <Link 
              href="#cta"
              className="w-full sm:w-auto px-8 py-4 bg-slate-900 hover:bg-primary-600 text-white rounded-full font-medium text-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-xl shadow-slate-900/10 hover:shadow-primary-600/30 hover:-translate-y-1"
            >
              Konsultasi Gratis
              <ArrowRight size={20} />
            </Link>
            <Link 
              href="#portfolio"
              className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-slate-50 text-slate-700 rounded-full font-medium text-lg transition-all duration-300 flex items-center justify-center gap-2 border border-slate-200 hover:border-slate-300"
            >
              Lihat Portofolio
            </Link>
          </div>

          <div className="pt-12 flex flex-wrap justify-center gap-6 md:gap-12 text-slate-500 font-medium text-sm md:text-base">
            <div className="flex items-center gap-2">
              <Check className="text-primary-500" size={20} />
              <span>Desain Modern & Clean</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="text-primary-500" size={20} />
              <span>Performa Tinggi</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="text-primary-500" size={20} />
              <span>Responsif di Semua Perangkat</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
