import { Star } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Budi Santoso",
      role: "Pemilik UMKM Kopi",
      content: "Sejak dibuatkan sistem kasir dan web order oleh Coding Studio, pesanan jauh lebih rapi dan penjualan meningkat karena pembeli mudah melihat menu.",
      rating: 5
    },
    {
      name: "Siti Aminah",
      role: "Kepala Sekolah",
      content: "Sistem PPDB online yang dibuat sangat stabil meski diakses ribuan orang bersamaan. Tim support juga sangat cepat tanggap.",
      rating: 5
    },
    {
      name: "Andi Wijaya",
      role: "Founder Startup",
      content: "Landing page startup kami terlihat sangat profesional dan berkelas internasional. Conversion rate naik 40% setelah redesign.",
      rating: 5
    }
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-primary-600 font-bold uppercase tracking-wider text-sm mb-2">Testimoni</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
            Apa Kata Klien Kami?
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testi, index) => (
            <div key={index} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
              <div className="flex gap-1 mb-6 text-yellow-400">
                {[...Array(testi.rating)].map((_, i) => (
                  <Star key={i} size={20} fill="currentColor" />
                ))}
              </div>
              <p className="text-slate-600 italic mb-8 leading-relaxed">
                "{testi.content}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center font-bold text-primary-700">
                  {testi.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{testi.name}</h4>
                  <p className="text-sm text-slate-500">{testi.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
