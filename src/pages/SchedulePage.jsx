/* eslint-disable no-unused-vars */
import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, MapPin, Users } from "lucide-react";
import Header from "../components/generalUseComponents/Header";

// Komponen Timeline Item
const TimelineItem = ({ time, title, description, isLast }) => {
  return (
    <div className="relative pl-8 pb-8">
      <div className="absolute left-0 top-3 w-4 h-4 rounded-full bg-orange-500 border-4 border-zinc-900"></div>
      {!isLast && (
        <div className="absolute left-1 top-7 w-0.5 h-full bg-orange-500/30"></div>
      )}
      <div className="bg-linear-to-br from-zinc-900/50 to-zinc-800/30 border border-white/5 rounded-xl p-4">
        <div className="flex items-center gap-3 mb-2">
          <Clock size={16} className="text-orange-500" />
          <span className="font-bold text-orange-500">{time}</span>
        </div>
        <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
        <p className="text-zinc-400">{description}</p>
      </div>
    </div>
  );
};

export default function SchedulePage() {
  const [activeDay, setActiveDay] = useState("day1");

  const schedules = {
    day1: {
      date: "15 November 2024",
      day: "Jumat",
      events: [
        {
          time: "10:00 - 20:00",
          title: "Race Pack Collection",
          description: "Pengambilan race pack di Gelora Bung Karno, Gate 7",
        },
        {
          time: "14:00 - 17:00",
          title: "Technical Meeting",
          description: "Briefing teknis untuk semua peserta di Hall A",
        },
        {
          time: "16:00 - 19:00",
          title: "Sponsor Expo",
          description: "Pameran produk dari sponsor-sponsor kami",
        },
      ],
    },
    day2: {
      date: "16 November 2024",
      day: "Sabtu",
      events: [
        {
          time: "10:00 - 20:00",
          title: "Race Pack Collection",
          description: "Pengambilan race pack di Gelora Bung Karno, Gate 7",
        },
        {
          time: "13:00 - 15:00",
          title: "Kids Run",
          description: "Lomba lari untuk anak usia 5-12 tahun (500m)",
        },
        {
          time: "16:00 - 19:00",
          title: "Sponsor Expo",
          description: "Pameran produk dari sponsor-sponsor kami",
        },
      ],
    },
    day3: {
      date: "17 November 2024",
      day: "Minggu",
      events: [
        {
          time: "04:00 - 05:30",
          title: "Gate Opening",
          description: "Pembukaan gerbang untuk peserta",
        },
        {
          time: "05:30 - 06:00",
          title: "Assembly",
          description: "Kumpul di area start sesuai kategori",
        },
        {
          time: "06:00",
          title: "5K Fun Run Start",
          description: "Start kategori 5K dari Monumen Nasional",
        },
        {
          time: "06:15",
          title: "10K Challenge Start",
          description: "Start kategori 10K dari Monumen Nasional",
        },
        {
          time: "06:30",
          title: "Half Marathon Start",
          description: "Start kategori Half Marathon dari Monumen Nasional",
        },
        {
          time: "07:00",
          title: "Full Marathon Start",
          description: "Start kategori Full Marathon dari Monumen Nasional",
        },
        {
          time: "08:30",
          title: "5K Finish Line",
          description: "Penutupan garis finish kategori 5K",
        },
        {
          time: "09:30",
          title: "10K Finish Line",
          description: "Penutupan garis finish kategori 10K",
        },
        {
          time: "10:30",
          title: "Awards Ceremony",
          description: "Pengumuman pemenang kategori 5K dan 10K",
        },
        {
          time: "11:00",
          title: "Half Marathon Finish Line",
          description: "Penutupan garis finish kategori Half Marathon",
        },
        {
          time: "13:00",
          title: "Full Marathon Finish Line",
          description: "Penutupan garis finish kategori Full Marathon",
        },
        {
          time: "14:00",
          title: "Closing Ceremony",
          description: "Acara penutupan dan pengumuman pemenang semua kategori",
        },
        {
          time: "15:00 - 20:00",
          title: "After Party",
          description: "Hiburan musik dan food truck di area finish",
        },
      ],
    },
  };

  const currentSchedule = schedules[activeDay];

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
            Jadwal <span className="text-orange-500">Acara</span>
          </h1>
          <p className="text-xl text-zinc-400 max-w-3xl mx-auto">
            Rencana lengkap kegiatan selama 3 hari pelaksanaan event
          </p>
        </motion.div>

        {/* Day Selector */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {Object.entries(schedules).map(([key, day]) => (
            <button
              key={key}
              onClick={() => setActiveDay(key)}
              className={`px-6 py-4 rounded-xl font-medium transition-all ${
                activeDay === key
                  ? "bg-linear-to-r from-orange-600 to-red-600 text-white shadow-lg shadow-orange-500/20"
                  : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700"
              }`}
            >
              <div className="text-sm font-bold">{day.day}</div>
              <div className="text-lg">{day.date}</div>
            </button>
          ))}
        </motion.div>

        {/* Day Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-linear-to-br from-zinc-900/50 to-zinc-800/30 border border-white/5 rounded-2xl p-6 md:p-8 mb-12"
        >
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <div className="text-2xl font-bold text-orange-500 mb-2">
                {currentSchedule.day}, {currentSchedule.date}
              </div>
              <div className="text-zinc-400">
                {currentSchedule.events.length} kegiatan
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 text-zinc-400">
                <MapPin size={18} />
                <span>Gelora Bung Karno</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-400">
                <Users size={18} />
                <span>Semua peserta</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <h2 className="text-2xl font-bold text-white mb-6">Rincian Jadwal</h2>

          <div className="bg-zinc-900/50 border border-white/5 rounded-2xl p-6">
            {currentSchedule.events.map((event, index) => (
              <TimelineItem
                key={index}
                time={event.time}
                title={event.title}
                description={event.description}
                isLast={index === currentSchedule.events.length - 1}
              />
            ))}
          </div>
        </motion.div>

        {/* Important Notes */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-12 grid md:grid-cols-2 gap-6"
        >
          <div className="bg-linear-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/20 rounded-2xl p-6">
            <h3 className="text-xl font-bold text-blue-500 mb-3">
              Catatan Penting
            </h3>
            <ul className="text-zinc-400 space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-blue-500 mt-1">•</span>
                <span>
                  Peserta wajib hadir 1 jam sebelum start time kategori
                  masing-masing
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500 mt-1">•</span>
                <span>
                  Pengambilan race pack hanya dapat dilakukan pada hari yang
                  ditentukan
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500 mt-1">•</span>
                <span>
                  Technical meeting wajib dihadiri oleh peserta Half dan Full
                  Marathon
                </span>
              </li>
            </ul>
          </div>

          <div className="bg-linear-to-br from-green-500/10 to-emerald-500/10 border border-green-500/20 rounded-2xl p-6">
            <h3 className="text-xl font-bold text-green-500 mb-3">
              Tips Persiapan
            </h3>
            <ul className="text-zinc-400 space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-1">•</span>
                <span>Istirahat cukup 2 hari sebelum lomba</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-1">•</span>
                <span>Hindari makanan berat 2 jam sebelum lomba</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-1">•</span>
                <span>Persiapkan perlengkapan sehari sebelum lomba</span>
              </li>
            </ul>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
