"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function FAQ() {
  const faqs = [
    {
      question: "Berapa lama proses pembuatan website atau sistem?",
      answer: "Waktu pengerjaan bergantung pada kompleksitas fitur. Untuk landing page standar biasanya memakan waktu 3-5 hari kerja. Sedangkan untuk sistem internal bisa memakan waktu 2-4 minggu."
    },
    {
      question: "Apakah ada biaya bulanan atau tahunan?",
      answer: "Ya, terdapat biaya perpanjangan domain dan hosting setiap tahunnya. Namun untuk tahun pertama, domain dan hosting sudah termasuk dalam paket pembuatan awal."
    },
    {
      question: "Apakah saya bisa request revisi jika ada yang kurang sesuai?",
      answer: "Tentu. Kami memberikan kuota revisi minor gratis selama masa pengerjaan dan masa garansi setelah proyek selesai."
    },
    {
      question: "Apakah saya perlu menyiapkan desain atau materi konten?",
      answer: "Akan lebih baik jika Anda sudah memiliki logo, gambar, dan teks materi. Namun jika belum ada, tim kami siap membantu membuatkan desain dan copywriting dasar untuk Anda."
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          
          <div className="w-full lg:w-1/3">
            <h2 className="text-primary-600 font-bold uppercase tracking-wider text-sm mb-2">FAQ</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight mb-4">
              Pertanyaan yang Sering Diajukan
            </h3>
            <p className="text-slate-600 mb-8">
              Temukan jawaban cepat untuk pertanyaan umum seputar layanan pembuatan website dan sistem kami.
            </p>
          </div>

          <div className="w-full lg:w-2/3 space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className={`border rounded-2xl overflow-hidden transition-all duration-300 ${openIndex === index ? 'border-primary-500 bg-primary-50/50 shadow-md' : 'border-slate-200 bg-white hover:border-primary-300'}`}
              >
                <button
                  className="w-full px-6 py-5 text-left flex justify-between items-center gap-4"
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                >
                  <span className="font-bold text-slate-900">{faq.question}</span>
                  <ChevronDown 
                    className={`shrink-0 text-slate-400 transition-transform duration-300 ${openIndex === index ? 'rotate-180 text-primary-600' : ''}`} 
                    size={20} 
                  />
                </button>
                <div 
                  className={`px-6 overflow-hidden transition-all duration-500 ease-in-out ${openIndex === index ? 'max-h-[1000px] pb-5 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <p className="text-slate-600 leading-relaxed pt-2 border-t border-slate-200/60">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
