/* eslint-disable no-unused-vars */
import { motion } from 'framer-motion';
import { CheckCircle2, QrCode } from 'lucide-react';

export default function SuccessPage({ onBackHome }) {
  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10"></div>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-zinc-900 border border-white/10 rounded-3xl p-8 md:p-12 max-w-md w-full text-center relative z-10 shadow-2xl shadow-orange-500/20"
      >
        <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500">
          <CheckCircle2 size={40} />
        </div>
        <h2 className="text-3xl font-bold text-white mb-2 font-poppins">
          Pendaftaran Berhasil!
        </h2>
        <p className="text-zinc-400 mb-8">
          Terima kasih telah bergabung. Tiket elektronik Anda telah siap.
        </p>

        <div className="bg-white p-6 rounded-xl mb-8">
          <div className="flex items-center justify-center mb-4 text-black">
            <QrCode size={150} />
          </div>
          <div className="text-xs font-mono text-zinc-500 uppercase tracking-widest">
            Scan untuk check-in
          </div>
        </div>

        <button
          onClick={onBackHome}
          className="block w-full py-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-medium transition-colors"
        >
          Kembali ke Beranda
        </button>
      </motion.div>
    </div>
  );
}