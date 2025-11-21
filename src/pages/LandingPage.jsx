/* eslint-disable no-unused-vars */
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, MapPin, Timer } from "lucide-react";
import { Runner } from "../../public";
import Header from "../components/generalUseComponents/Header";

function Countdown() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 30);

    const interval = setInterval(() => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference <= 0) {
        clearInterval(interval);
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / 1000 / 60) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      setTimeLeft({ days, hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex gap-4 md:gap-8 mt-8">
      {[
        { label: "Hari", value: timeLeft.days },
        { label: "Jam", value: timeLeft.hours },
        { label: "Menit", value: timeLeft.minutes },
        { label: "Detik", value: timeLeft.seconds },
      ].map((item, i) => (
        <div key={i} className="flex flex-col items-center">
          <div className="text-3xl md:text-5xl font-bold font-poppins bg-clip-text text-transparent bg-linear-to-b from-white to-zinc-400">
            {String(item.value).padStart(2, "0")}
          </div>
          <div className="text-xs md:text-sm uppercase tracking-wider text-zinc-500 mt-1">
            {item.label}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-zinc-950 overflow-hidden relative text-zinc-50">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -top-[20%] -left-[10%] w-[70%] h-[70%] bg-orange-600/20 rounded-full blur-[120px] mix-blend-screen animate-pulse"
          style={{ animationDuration: "4s" }}
        />
        <div className="absolute top-[40%] -right-[10%] w-[60%] h-[60%] bg-red-600/10 rounded-full blur-[100px] mix-blend-screen" />
        <div className="absolute -bottom-[20%] left-[20%] w-[50%] h-[50%] bg-blue-600/10 rounded-full blur-[100px] mix-blend-screen" />
      </div>
      <div className="py-10">
        <Header />
      </div>

      {/* Hero Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 pt-12 md:pt-24 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-500 text-xs font-bold tracking-wider uppercase mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
              </span>
              Registrasi Dibuka
            </div>

            <h1 className="text-5xl md:text-7xl font-extrabold font-poppins leading-[1.1] tracking-tight text-white mb-6">
              RUN BEYOND <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-orange-500 via-red-500 to-orange-500">
                LIMITS
              </span>
            </h1>

            <p className="text-lg md:text-xl text-zinc-400 max-w-lg mb-8 font-light">
              Race. Connect. Achieve. Bergabunglah dalam event lari terbesar
              tahun ini. Tantang dirimu dan rasakan energi komunitas.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <a
                href="/register"
                className="group flex items-center justify-center gap-2 px-8 py-4 bg-linear-to-r from-orange-600 to-red-600 text-white rounded-full font-bold text-lg hover:shadow-[0_0_30px_-5px_rgba(234,88,12,0.5)] transition-all hover:scale-105"
              >
                Daftar Sekarang
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <button className="flex items-center justify-center gap-2 px-8 py-4 bg-zinc-900 border border-zinc-800 text-white rounded-full font-semibold text-lg hover:bg-zinc-800 transition-all">
                Lihat Jadwal
              </button>
            </div>

            <div className="border-t border-zinc-800 pt-8">
              <p className="text-zinc-500 text-sm mb-4 uppercase tracking-widest font-semibold">
                Event Dimulai Dalam
              </p>
              <Countdown />
            </div>
          </motion.div>

          {/* Visual Side */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block h-[600px]"
          >
            <div className="absolute inset-0 bg-zinc-800 rounded-4xl overflow-hidden border border-white/5 shadow-2xl shadow-orange-500/20">
              {/* Ganti dengan gambar lokal atau placeholder */}
              <img
                src={Runner}
                alt="Runner"
                className="w-full h-full object-cover opacity-80 hover:scale-105 transition-transform duration-700 ease-out"
              />

              {/* Info Cards floating */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 4,
                  ease: "easeInOut",
                }}
                className="absolute top-10 right-10 bg-black/60 backdrop-blur-md border border-white/10 p-4 rounded-2xl shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-500">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <div className="text-xs text-zinc-400">Lokasi</div>
                    <div className="font-bold text-white">
                      Gelora Bung Karno
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 5,
                  ease: "easeInOut",
                  delay: 1,
                }}
                className="absolute bottom-20 left-10 bg-black/60 backdrop-blur-md border border-white/10 p-4 rounded-2xl shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-500">
                    <Calendar size={20} />
                  </div>
                  <div>
                    <div className="text-xs text-zinc-400">Tanggal</div>
                    <div className="font-bold text-white">25 Des 2025</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Stats / Features Strip */}
        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 border-y border-white/5 py-12">
          {[
            { label: "Peserta", value: "5,000+" },
            { label: "Total Hadiah", value: "IDR 500jt" },
            { label: "Kategori", value: "4 Race" },
            { label: "Negara", value: "12+" },
          ].map((stat, i) => (
            <div key={i} className="text-center md:text-left">
              <div className="text-3xl md:text-4xl font-bold font-poppins text-white mb-1">
                {stat.value}
              </div>
              <div className="text-zinc-500 text-sm font-medium uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
