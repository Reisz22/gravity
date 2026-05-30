import { Globe, LayoutDashboard, Smartphone, Building, Monitor, GraduationCap } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: <Globe className="text-primary-500" size={32} />,
      title: "Website Company Profile",
      description: "Tingkatkan kredibilitas bisnis Anda dengan website profil perusahaan yang elegan, modern, dan informatif.",
    },
    {
      icon: <Monitor className="text-primary-500" size={32} />,
      title: "Landing Page",
      description: "Halaman konversi tinggi yang didesain khusus untuk kampanye marketing dan penjualan produk/jasa Anda.",
    },
    {
      icon: <LayoutDashboard className="text-primary-500" size={32} />,
      title: "Dashboard Admin",
      description: "Sistem manajemen data interaktif untuk memantau performa bisnis, laporan, dan analitik secara real-time.",
    },
    {
      icon: <Building className="text-primary-500" size={32} />,
      title: "Sistem Internal UMKM",
      description: "Digitalisasi operasional UMKM mulai dari kasir (POS), inventori, hingga pembukuan otomatis.",
    },
    {
      icon: <GraduationCap className="text-primary-500" size={32} />,
      title: "Sistem Sekolah & Instansi",
      description: "Aplikasi penerimaan siswa baru, e-learning, portal absensi, dan sistem informasi manajemen sekolah.",
    },
    {
      icon: <Smartphone className="text-primary-500" size={32} />,
      title: "Custom Web App",
      description: "Pengembangan aplikasi web berbasis kebutuhan spesifik startup atau bisnis skala berkembang.",
    },
  ];

  return (
    <section id="services" className="py-24 lg:py-32 bg-slate-50/50">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-primary-600 font-semibold tracking-widest text-xs uppercase mb-3">Layanan Kami</h2>
          <h3 className="text-3xl md:text-5xl font-bold text-slate-900 leading-tight mb-6 tracking-tight">
            Solusi Digital Lengkap
          </h3>
          <p className="text-slate-500 text-lg md:text-xl font-light">
            Kami menghadirkan teknologi yang tepat guna untuk memecahkan tantangan spesifik di industri Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-white p-10 rounded-[2rem] border border-slate-100/50 shadow-sm hover:shadow-2xl hover:shadow-slate-200/50 hover:-translate-y-2 transition-all duration-500 group"
            >
              <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary-600 group-hover:scale-110 transition-all duration-500">
                <div className="text-primary-600 group-hover:text-white transition-colors duration-500">
                  {service.icon}
                </div>
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-4 tracking-tight">{service.title}</h4>
              <p className="text-slate-500 leading-relaxed font-light">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
