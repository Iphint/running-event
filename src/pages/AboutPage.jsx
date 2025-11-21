/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import { Users, Award, Heart, Target } from "lucide-react";
import { Marathon, RunnerMan } from "../../public";
import Header from "../components/generalUseComponents/Header";

export default function AboutPage() {
  const stats = [
    { value: "5.000+", label: "Peserta", icon: Users },
    { value: "5 Tahun", label: "Berjalan", icon: Award },
    { value: "12 Kota", label: "Di Indonesia", icon: Heart },
    { value: "100%", label: "Kepuasan", icon: Target },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 py-12 px-4 md:px-8">
      <Header />
      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold font-poppins mb-6">
            Tentang <span className="text-orange-500">RUN BEYOND LIMITS</span>
          </h1>
          <p className="text-xl text-zinc-400 max-w-3xl mx-auto">
            Event lari terbesar di Indonesia yang menginspirasi ribuan orang
            untuk melampaui batas mereka
          </p>
        </motion.div>

        {/* Mission Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-3xl font-bold text-white mb-6">Misi Kami</h2>
            <p className="text-zinc-400 mb-6">
              RUN BEYOND LIMITS hadir untuk menciptakan komunitas yang sehat,
              kuat, dan saling mendukung. Kami percaya bahwa setiap orang
              memiliki potensi tak terbatas yang hanya perlu dibangkitkan
              melalui tantangan yang tepat.
            </p>
            <p className="text-zinc-400 mb-8">
              Melalui event lari ini, kami tidak hanya mengajak Anda berlari,
              tetapi juga menemukan kekuatan dalam diri sendiri, membangun
              solidaritas, dan merayakan pencapaian bersama.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-orange-500">
                <div className="w-8 h-8 bg-orange-500/20 rounded-full flex items-center justify-center">
                  <Heart size={16} />
                </div>
                <span>Kesehatan</span>
              </div>
              <div className="flex items-center gap-2 text-blue-500">
                <div className="w-8 h-8 bg-blue-500/20 rounded-full flex items-center justify-center">
                  <Users size={16} />
                </div>
                <span>Komunitas</span>
              </div>
              <div className="flex items-center gap-2 text-green-500">
                <div className="w-8 h-8 bg-green-500/20 rounded-full flex items-center justify-center">
                  <Target size={16} />
                </div>
                <span>Prestasi</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="relative"
          >
            <div className="bg-linear-to-br from-orange-500/20 to-red-500/20 rounded-2xl p-1">
              <img
                src={Marathon}
                alt="Runners"
                className="w-full h-96 object-contain rounded-xl"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-white text-zinc-900 px-6 py-3 rounded-xl font-bold shadow-lg">
              #BeyondLimits
            </div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="text-center p-6 bg-zinc-900/50 border border-white/5 rounded-2xl"
              >
                <div className="w-16 h-16 bg-linear-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon size={24} className="text-white" />
                </div>
                <div className="text-3xl font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-zinc-400">{stat.label}</div>
              </div>
            );
          })}
        </motion.div>

        {/* History Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="bg-linear-to-br from-zinc-900/50 to-zinc-800/30 border border-white/5 rounded-3xl p-8 md:p-12 mb-20"
        >
          <h2 className="text-3xl font-bold text-white mb-6">
            Perjalanan Kami
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold text-orange-500 mb-3">2020</h3>
              <p className="text-zinc-400">
                RUN BEYOND LIMITS dimulai sebagai event komunitas kecil dengan
                500 peserta di Jakarta.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-orange-500 mb-3">2022</h3>
              <p className="text-zinc-400">
                Ekspansi ke 5 kota besar di Indonesia dengan total peserta
                mencapai 3.000 orang.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-orange-500 mb-3">2024</h3>
              <p className="text-zinc-400">
                Menjadi event lari terbesar di Indonesia dengan 5.000+ peserta
                dan hadiah total IDR 500 juta.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold text-white mb-6">
            Siap Melampaui Batasmu?
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto mb-8">
            Bergabunglah dengan ribuan pelari yang telah menemukan kekuatan
            dalam diri mereka. Setiap langkah adalah pencapaian.
          </p>
          <a
            href="/register"
            className="inline-block px-8 py-4 bg-linear-to-r from-orange-600 to-red-600 text-white font-bold rounded-full hover:shadow-lg hover:shadow-orange-500/20 transition-all"
          >
            Daftar Sekarang
          </a>
        </motion.div>
      </div>
    </div>
  );
}
