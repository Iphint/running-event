/* eslint-disable no-unused-vars */
import { motion } from 'framer-motion';
import { CheckCircle2, MapPin, Timer } from 'lucide-react';
import { raceCategories } from '../../constants/raceCategories';

export default function CategorySelectionStep({ selectedCategory, onSelectCategory }) {
  return (
    <motion.div
      key="step2"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <h3 className="text-xl font-semibold mb-6">
        Pilih Kategori Race
      </h3>
      <div className="grid md:grid-cols-2 gap-4">
        {raceCategories.map((cat) => (
          <div
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            className={`relative cursor-pointer group border rounded-2xl p-6 transition-all duration-300 ${
              selectedCategory === cat.id
                ? `bg-linear-to-br ${cat.color} border-transparent scale-[1.02] shadow-lg`
                : "bg-zinc-800 border-zinc-700 hover:border-zinc-500 hover:bg-zinc-750"
            }`}
          >
            <div className="flex justify-between items-start mb-4">
              <h4
                className={`text-2xl font-bold font-poppins ${selectedCategory === cat.id ? "text-white" : "text-white"}`}
              >
                {cat.name}
              </h4>
              {selectedCategory === cat.id && (
                <div className="bg-white text-black rounded-full p-1">
                  <CheckCircle2 size={16} />
                </div>
              )}
            </div>
            <div
              className={`space-y-2 text-sm ${selectedCategory === cat.id ? "text-white/90" : "text-zinc-400"}`}
            >
              <div className="flex items-center gap-2">
                <MapPin size={16} /> {cat.distance}
              </div>
              <div className="flex items-center gap-2">
                <Timer size={16} /> {cat.time}
              </div>
            </div>
            <div
              className={`mt-4 pt-4 border-t ${selectedCategory === cat.id ? "border-white/20" : "border-zinc-700"}`}
            >
              <span
                className={`text-lg font-bold ${selectedCategory === cat.id ? "text-white" : "text-orange-500"}`}
              >
                {cat.price}
              </span>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}