/* eslint-disable no-unused-vars */
import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Flag, Compass, Zap } from "lucide-react";
import Header from "../components/generalUseComponents/Header";

export default function RoutePage() {
  const [activeCategory, setActiveCategory] = useState("10k");

  const routes = {
    "5k": {
      name: "5K Fun Run",
      distance: "5 km",
      elevation: "+25m",
      checkpoints: 2,
      description: "Rute ramah pemula dengan pemandangan indah sepanjang jalur",
      mapUrl:
        "https://images.unsplash.com/photo-1506029019171-0be80b5e5f0c?auto=format&fit=crop&w=800",
      highlights: [
        { km: 0, name: "Start - Monumen Nasional", icon: Flag },
        { km: 2.5, name: "Check Point 1 - Taman Suropati", icon: Zap },
        { km: 5, name: "Finish - Bundaran HI", icon: Flag },
      ],
    },
    "10k": {
      name: "10K Challenge",
      distance: "10 km",
      elevation: "+78m",
      checkpoints: 4,
      description: "Tantangan menengah dengan beberapa tanjakan ringan",
      mapUrl:
        "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=800",
      highlights: [
        { km: 0, name: "Start - Monumen Nasional", icon: Flag },
        { km: 2.5, name: "Check Point 1 - Taman Suropati", icon: Zap },
        { km: 5, name: "Check Point 2 - Bundaran HI", icon: Zap },
        { km: 7.5, name: "Check Point 3 - Taman Menteng", icon: Zap },
        { km: 10, name: "Finish - Monumen Nasional", icon: Flag },
      ],
    },
    half: {
      name: "Half Marathon",
      distance: "21.1 km",
      elevation: "+215m",
      checkpoints: 8,
      description: "Rute menantang melintasi pusat kota Jakarta",
      mapUrl:
        "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?auto=format&fit=crop&w=800",
      highlights: [
        { km: 0, name: "Start - Monumen Nasional", icon: Flag },
        { km: 5, name: "Check Point 1 - Bundaran HI", icon: Zap },
        { km: 10, name: "Check Point 2 - Taman Suropati", icon: Zap },
        { km: 15, name: "Check Point 3 - Taman Menteng", icon: Zap },
        { km: 20, name: "Check Point 4 - Taman Suropati", icon: Zap },
        { km: 21.1, name: "Finish - Monumen Nasional", icon: Flag },
      ],
    },
    full: {
      name: "Full Marathon",
      distance: "42.2 km",
      elevation: "+428m",
      checkpoints: 16,
      description: "Rute penuh tantangan melintasi Jakarta dan sekitarnya",
      mapUrl:
        "https://images.unsplash.com/photo-1519225516785-71c234f37b6c?auto=format&fit=crop&w=800",
      highlights: [
        { km: 0, name: "Start - Monumen Nasional", icon: Flag },
        { km: 10, name: "Check Point 1 - Bundaran HI", icon: Zap },
        { km: 20, name: "Check Point 2 - Taman Suropati", icon: Zap },
        { km: 30, name: "Check Point 3 - Taman Menteng", icon: Zap },
        { km: 40, name: "Check Point 4 - Taman Suropati", icon: Zap },
        { km: 42.2, name: "Finish - Monumen Nasional", icon: Flag },
      ],
    },
  };

  const currentRoute = routes[activeCategory];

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
            Rute <span className="text-orange-500">Lomba</span>
          </h1>
          <p className="text-xl text-zinc-400 max-w-3xl mx-auto">
            Jelajahi rute lomba yang telah kami desain dengan cermat untuk
            pengalaman terbaik
          </p>
        </motion.div>

        {/* Category Selector */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {Object.entries(routes).map(([key, route]) => (
            <button
              key={key}
              onClick={() => setActiveCategory(key)}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                activeCategory === key
                  ? "bg-linear-to-r from-orange-600 to-red-600 text-white shadow-lg shadow-orange-500/20"
                  : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700"
              }`}
            >
              {route.name}
            </button>
          ))}
        </motion.div>

        {/* Route Details */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          {/* Map Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="bg-linear-to-br from-zinc-800/50 to-zinc-700/30 border border-white/5 rounded-2xl overflow-hidden">
              <img
                src={currentRoute.mapUrl}
                alt={`${currentRoute.name} Route`}
                className="w-full h-96 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">
                  {currentRoute.name}
                </h3>
                <p className="text-zinc-400 mb-4">{currentRoute.description}</p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-zinc-900/50 border border-white/5 rounded-lg p-4">
                    <div className="text-zinc-500 text-sm mb-1">Jarak</div>
                    <div className="text-white font-bold">
                      {currentRoute.distance}
                    </div>
                  </div>
                  <div className="bg-zinc-900/50 border border-white/5 rounded-lg p-4">
                    <div className="text-zinc-500 text-sm mb-1">Elevasi</div>
                    <div className="text-white font-bold">
                      {currentRoute.elevation}
                    </div>
                  </div>
                  <div className="bg-zinc-900/50 border border-white/5 rounded-lg p-4">
                    <div className="text-zinc-500 text-sm mb-1">
                      Check Point
                    </div>
                    <div className="text-white font-bold">
                      {currentRoute.checkpoints}
                    </div>
                  </div>
                  <div className="bg-zinc-900/50 border border-white/5 rounded-lg p-4">
                    <div className="text-zinc-500 text-sm mb-1">Kategori</div>
                    <div className="text-white font-bold">
                      {routes[activeCategory].name}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Highlights Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <h2 className="text-2xl font-bold text-white mb-6">
              Titik Penting
            </h2>
            <div className="space-y-6">
              {currentRoute.highlights.map((point, index) => {
                const Icon = point.icon;
                return (
                  <div key={index} className="flex items-start gap-4">
                    <div className="flex flex-col items-center">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          point.icon === Flag
                            ? "bg-orange-500 text-white"
                            : "bg-blue-500/20 text-blue-500 border border-blue-500/30"
                        }`}
                      >
                        <Icon size={16} />
                      </div>
                      {index < currentRoute.highlights.length - 1 && (
                        <div className="w-0.5 h-12 bg-blue-500/30"></div>
                      )}
                    </div>
                    <div>
                      <div className="font-bold text-white">{point.km} km</div>
                      <div className="text-zinc-400">{point.name}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-12 p-6 bg-linear-to-br from-orange-500/10 to-red-500/10 border border-orange-500/20 rounded-xl">
              <h3 className="text-xl font-bold text-orange-500 mb-3">
                Tips Rute
              </h3>
              <ul className="text-zinc-400 space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-orange-500">•</span>
                  <span>Hidrasi cukup di setiap check point</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500">•</span>
                  <span>Pakai sepatu lari yang sudah nyaman</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500">•</span>
                  <span>Kenali rute sebelum hari H</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500">•</span>
                  <span>Ikuti arahan petugas di sepanjang rute</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Facilities Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="grid md:grid-cols-3 gap-8"
        >
          <div className="bg-linear-to-br from-zinc-900/50 to-zinc-800/30 border border-white/5 rounded-2xl p-6">
            <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center mb-4">
              <MapPin size={24} className="text-blue-500" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Pos Penjagaan</h3>
            <p className="text-zinc-400">
              Petugas medis dan keamanan siap membantu di setiap check point.
            </p>
          </div>

          <div className="bg-linear-to-br from-zinc-900/50 to-zinc-800/30 border border-white/5 rounded-2xl p-6">
            <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mb-4">
              <Compass size={24} className="text-green-500" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Penunjuk Arah</h3>
            <p className="text-zinc-400">
              Marking jelas dan petunjuk arah di setiap persimpangan penting.
            </p>
          </div>

          <div className="bg-linear-to-br from-zinc-900/50 to-zinc-800/30 border border-white/5 rounded-2xl p-6">
            <div className="w-12 h-12 bg-orange-500/20 rounded-full flex items-center justify-center mb-4">
              <Zap size={24} className="text-orange-500" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Fasilitas</h3>
            <p className="text-zinc-400">
              Toilet portabel, air, dan snack tersedia di setiap check point.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
