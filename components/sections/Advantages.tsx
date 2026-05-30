import { Shield, Zap, Heart, Laptop, Clock, Headset } from "lucide-react";

export default function Advantages() {
  const advantages = [
    {
      icon: <Zap size={28} />,
      title: "Performa Cepat",
      description: "Website dioptimalkan untuk waktu muat (loading) di bawah 3 detik."
    },
    {
      icon: <Laptop size={28} />,
      title: "Desain Responsif",
      description: "Tampilan sempurna dan fungsional di HP, tablet, maupun desktop."
    },
    {
      icon: <Shield size={28} />,
      title: "Keamanan Terjamin",
      description: "Perlindungan data dengan standar keamanan web modern terkini."
    },
    {
      icon: <Clock size={28} />,
      title: "Tepat Waktu",
      description: "Pengerjaan proyek terjadwal rapi dengan milestone yang jelas."
    },
    {
      icon: <Heart size={28} />,
      title: "Mudah Dikelola",
      description: "Sistem admin yang user-friendly, bahkan bagi pengguna awam."
    },
    {
      icon: <Headset size={28} />,
      title: "Support Penuh",
      description: "Layanan maintenance dan garansi error setelah serah terima proyek."
    }
  ];

  return (
    <section className="py-24 bg-primary-600 text-white relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-primary-500/50 blur-3xl" />
      <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-primary-700/50 blur-3xl" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-primary-200 font-bold uppercase tracking-wider text-sm mb-2">Keunggulan Kami</h2>
          <h3 className="text-3xl md:text-4xl font-bold leading-tight mb-4">
            Mengapa Memilih Coding Studio?
          </h3>
          <p className="text-primary-100 text-lg">
            Kami tidak hanya sekadar menulis kode, kami memastikan hasil akhir memberikan dampak nyata bagi bisnis Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {advantages.map((adv, index) => (
            <div 
              key={index} 
              className="bg-white/10 backdrop-blur-lg border border-white/20 p-8 rounded-3xl hover:bg-white/20 transition duration-300"
            >
              <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center mb-6 text-white">
                {adv.icon}
              </div>
              <h4 className="text-xl font-bold mb-3">{adv.title}</h4>
              <p className="text-primary-100 leading-relaxed">
                {adv.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
