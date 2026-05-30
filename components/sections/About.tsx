import { Code, Users, Lightbulb } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Visual/Image Side */}
          <div className="w-full lg:w-1/2 relative">
            <div className="aspect-square md:aspect-video lg:aspect-square rounded-3xl overflow-hidden bg-slate-100 relative z-10 border border-slate-200">
              {/* Fallback pattern if no image */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center">
                <Code size={120} className="text-primary-200" />
              </div>
            </div>
            {/* Decorative Elements */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary-100 rounded-full blur-2xl -z-10" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-blue-100 rounded-full blur-2xl -z-10" />
            
            {/* Stats Card Overlay */}
            <div className="absolute -bottom-6 right-0 md:-right-8 bg-white p-5 md:p-6 rounded-2xl shadow-xl border border-slate-100 glass-card">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-xl flex items-center justify-center">
                  <Users size={24} />
                </div>
                <div>
                  <h4 className="text-2xl font-bold text-slate-900">50+</h4>
                  <p className="text-sm text-slate-500 font-medium">Klien Puas</p>
                </div>
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="w-full lg:w-1/2 space-y-8">
            <div>
              <h2 className="text-primary-600 font-bold uppercase tracking-wider text-sm mb-2">Tentang Kami</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
                Mitra Teknologi Terbaik untuk Pertumbuhan Bisnis Anda
              </h3>
            </div>
            
            <p className="text-slate-600 text-lg leading-relaxed">
              Coding Studio Software house lahir dari visi untuk mendemokratisasi akses teknologi bagi berbagai skala bisnis. Kami percaya bahwa UMKM, sekolah, dan startup kecil berhak memiliki sistem digital yang profesional dan andal.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-md transition duration-300">
                <div className="w-10 h-10 bg-white shadow-sm border border-slate-100 text-primary-600 rounded-lg flex items-center justify-center mb-4">
                  <Lightbulb size={20} />
                </div>
                <h4 className="font-bold text-slate-900 mb-2">Solusi Inovatif</h4>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Kami tidak sekadar membuat web, tetapi merancang solusi yang memecahkan masalah operasional Anda.
                </p>
              </div>
              
              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-md transition duration-300">
                <div className="w-10 h-10 bg-white shadow-sm border border-slate-100 text-primary-600 rounded-lg flex items-center justify-center mb-4">
                  <Code size={20} />
                </div>
                <h4 className="font-bold text-slate-900 mb-2">Kode Berkualitas</h4>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Struktur kode yang bersih, aman, dan mudah dikembangkan untuk kebutuhan jangka panjang.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
