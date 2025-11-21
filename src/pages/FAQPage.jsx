/* eslint-disable no-unused-vars */
import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import Header from "../components/generalUseComponents/Header";

// Komponen FAQ Item
const FAQItem = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className="border-b border-zinc-800">
      <button
        className="w-full text-left py-6 focus:outline-none"
        onClick={onClick}
      >
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-medium text-white">{question}</h3>
          <ChevronDown
            size={20}
            className={`text-zinc-500 transition-transform ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </div>
      </button>
      <motion.div
        initial={false}
        animate={{ height: isOpen ? "auto" : 0 }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden"
      >
        <div className="pb-6 text-zinc-400 pr-6">{answer}</div>
      </motion.div>
    </div>
  );
};

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "Apa saja syarat untuk mendaftar?",
      answer:
        "Peserta harus berusia minimal 12 tahun untuk kategori 5K, 15 tahun untuk 10K, dan 18 tahun untuk Half dan Full Marathon. Semua peserta harus dalam kondisi sehat dan menandatangani surat pernyataan kesehatan saat registrasi.",
    },
    {
      question: "Bagaimana proses pengambilan race pack?",
      answer:
        "Race pack dapat diambil di Gelora Bung Karno pada H-2 dan H-1 lomba (15-16 November 2024) antara pukul 10.00-20.00 WIB. Peserta harus membawa KTP asli dan bukti pembayaran. Pengambilan race pack tidak bisa diwakilkan.",
    },
    {
      question: "Apakah ada batas waktu untuk menyelesaikan lomba?",
      answer:
        "Ya, setiap kategori memiliki batas waktu: 5K (1.5 jam), 10K (2.5 jam), Half Marathon (4 jam), dan Full Marathon (7 jam). Peserta yang tidak mencapai garis finish dalam batas waktu akan dijemput oleh mobil sweeper.",
    },
    {
      question: "Apa yang termasuk dalam race pack?",
      answer:
        "Race pack berisi: BIB number dengan chip timing, race t-shirt, goodie bag dengan voucher makanan, dan kartu peserta. Untuk kategori Half dan Full Marathon, juga termasuk gelang medis dan pouch khusus.",
    },
    {
      question: "Bagaimana sistem penilaian dan hadiah?",
      answer:
        "Penilaian menggunakan chip timing yang terpasang di BIB. Hadiah diberikan untuk 3 besar umum dan 3 besar kategori (putra/putri). Total hadiah mencapai IDR 500 juta, termasuk uang tunai, trophy, dan merchandise eksklusif.",
    },
    {
      question: "Apakah boleh membawa kamera atau drone?",
      answer:
        "Peserta diperbolehkan membawa kamera action (GoPro, dll) yang dipasang di tubuh atau helm. Penggunaan drone tidak diizinkan selama event berlangsung karena alasan keamanan dan privasi.",
    },
    {
      question: "Bagaimana jika saya tidak bisa hadir pada hari lomba?",
      answer:
        "Pendaftaran bersifat non-refundable. Namun, Anda dapat mentransfer slot kepada orang lain dengan biaya administrasi IDR 50.000 melalui sistem transfer di dashboard peserta maksimal 7 hari sebelum event.",
    },
    {
      question: "Apa yang harus dilakukan jika mengalami cedera selama lomba?",
      answer:
        "Segera hubungi petugas medis terdekat yang mengenakan rompi oranye. Setiap check point dilengkapi dengan tim medis yang siap memberikan pertolongan pertama. Untuk kondisi darurat, hubungi nomor darurat yang tertera di BIB Anda.",
    },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 py-12 px-4 md:px-8">
      <Header />
      <div className="max-w-4xl mx-auto">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="w-16 h-16 bg-orange-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <HelpCircle size={32} className="text-orange-500" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold font-poppins mb-6">
            Pertanyaan <span className="text-orange-500">Umum</span>
          </h1>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
            Temukan jawaban untuk pertanyaan yang sering diajukan tentang event
            kami
          </p>
        </motion.div>

        {/* FAQ Categories */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid md:grid-cols-4 gap-4 mb-12"
        >
          {["Registrasi", "Race Pack", "Lomba", "Hadiah"].map(
            (category, index) => (
              <button
                key={index}
                className="py-3 px-4 bg-zinc-800 hover:bg-zinc-700 rounded-xl text-sm font-medium transition-colors"
              >
                {category}
              </button>
            )
          )}
        </motion.div>

        {/* FAQ List */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-zinc-900/50 border border-white/5 rounded-2xl overflow-hidden"
        >
          <div className="px-6 py-4 bg-zinc-800/50 border-b border-white/5">
            <h2 className="text-lg font-bold text-orange-500">
              Semua Pertanyaan ({faqs.length})
            </h2>
          </div>

          <div className="divide-y divide-zinc-800">
            {faqs.map((faq, index) => (
              <FAQItem
                key={index}
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === index}
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              />
            ))}
          </div>
        </motion.div>

        {/* Contact Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <h2 className="text-2xl font-bold text-white mb-4">
            Masih Punya Pertanyaan?
          </h2>
          <p className="text-zinc-400 mb-8 max-w-2xl mx-auto">
            Tim kami siap membantu Anda. Hubungi kami melalui email atau media
            sosial untuk informasi lebih lanjut.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-linear-to-br from-zinc-900/50 to-zinc-800/30 border border-white/5 rounded-2xl p-6">
              <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Email</h3>
              <p className="text-zinc-400 mb-2">info@runbeyondlimits.id</p>
              <p className="text-zinc-400">support@runbeyondlimits.id</p>
            </div>

            <div className="bg-linear-to-br from-zinc-900/50 to-zinc-800/30 border border-white/5 rounded-2xl p-6">
              <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Telepon</h3>
              <p className="text-zinc-400 mb-2">(021) 1234-5678</p>
              <p className="text-zinc-400">WhatsApp: +62 812-3456-7890</p>
            </div>

            <div className="bg-linear-to-br from-zinc-900/50 to-zinc-800/30 border border-white/5 rounded-2xl p-6">
              <div className="w-12 h-12 bg-orange-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">
                Media Sosial
              </h3>
              <p className="text-zinc-400 mb-2">@runbeyondlimits</p>
              <div className="flex justify-center gap-3">
                <a href="#" className="text-blue-500 hover:text-blue-400">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                  </svg>
                </a>
                <a href="#" className="text-pink-500 hover:text-pink-400">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect
                      x="2"
                      y="2"
                      width="20"
                      height="20"
                      rx="5"
                      ry="5"
                    ></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </a>
                <a href="#" className="text-blue-400 hover:text-blue-300">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
