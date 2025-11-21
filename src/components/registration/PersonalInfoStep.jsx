/* eslint-disable no-unused-vars */
import { motion } from 'framer-motion';

export default function PersonalInfoStep({ register, errors, trigger }) {
  return (
    <motion.div
      key="step1"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <h3 className="text-xl font-semibold mb-6">
        Data Diri Lengkap
      </h3>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm text-zinc-400">
            Nama Lengkap
          </label>
          <input
            {...register("full_name", {
              required: "Nama wajib diisi",
            })}
            className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all"
            placeholder="John Doe"
          />
          {errors.full_name && (
            <span className="text-red-500 text-xs">
              {errors.full_name.message}
            </span>
          )}
        </div>
        <div className="space-y-2">
          <label className="text-sm text-zinc-400">Email</label>
          <input
            {...register("email", {
              required: "Email wajib diisi",
              pattern: {
                value: /^\S+@\S+$/i,
                message: "Email tidak valid",
              },
            })}
            className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all"
            placeholder="email@example.com"
          />
          {errors.email && (
            <span className="text-red-500 text-xs">
              {errors.email.message}
            </span>
          )}
        </div>
        <div className="space-y-2">
          <label className="text-sm text-zinc-400">Nomor HP</label>
          <input
            {...register("phone", {
              required: "Nomor HP wajib diisi",
            })}
            className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all"
            placeholder="0812..."
          />
          {errors.phone && (
            <span className="text-red-500 text-xs">
              {errors.phone.message}
            </span>
          )}
        </div>
        <div className="space-y-2">
          <label className="text-sm text-zinc-400">Kota Asal</label>
          <input
            {...register("city", { required: "Kota wajib diisi" })}
            className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all"
            placeholder="Jakarta"
          />
          {errors.city && (
            <span className="text-red-500 text-xs">
              {errors.city.message}
            </span>
          )}
        </div>
        <div className="space-y-2">
          <label className="text-sm text-zinc-400">
            Tanggal Lahir
          </label>
          <input
            type="date"
            {...register("date_of_birth", {
              required: "Tanggal lahir wajib diisi",
            })}
            className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all scheme-dark"
          />
          {errors.date_of_birth && (
            <span className="text-red-500 text-xs">
              {errors.date_of_birth.message}
            </span>
          )}
        </div>
        <div className="space-y-2">
          <label className="text-sm text-zinc-400">
            Jenis Kelamin
          </label>
          <select
            {...register("gender", {
              required: "Pilih jenis kelamin",
            })}
            className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all appearance-none"
          >
            <option value="">Pilih...</option>
            <option value="L">Laki-laki</option>
            <option value="P">Perempuan</option>
          </select>
          {errors.gender && (
            <span className="text-red-500 text-xs">
              {errors.gender.message}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}