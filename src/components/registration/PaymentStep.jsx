/* eslint-disable no-unused-vars */
import { motion } from 'framer-motion';
import { CreditCard, Wallet, Building2 } from 'lucide-react';
import { raceCategories } from '../../constants/raceCategories';

export default function PaymentStep({ selectedCategory }) {
  const selectedCategoryData = raceCategories.find(c => c.id === selectedCategory);
  const basePrice = selectedCategoryData 
    ? parseInt(selectedCategoryData.price.replace(/\D/g, "")) 
    : 0;
  const total = basePrice + 5000;

  return (
    <motion.div
      key="step3"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <h3 className="text-xl font-semibold mb-6">
        Pembayaran & Konfirmasi
      </h3>
      <div className="bg-zinc-800 rounded-2xl p-6 mb-8 border border-zinc-700">
        <div className="flex justify-between mb-4 pb-4 border-b border-zinc-700">
          <span className="text-zinc-400">Kategori</span>
          <span className="font-bold">
            {selectedCategoryData?.name}
          </span>
        </div>
        <div className="flex justify-between mb-2">
          <span className="text-zinc-400">Harga Tiket</span>
          <span>
            {selectedCategoryData?.price}
          </span>
        </div>
        <div className="flex justify-between mb-4">
          <span className="text-zinc-400">Biaya Admin</span>
          <span>IDR 5.000</span>
        </div>
        <div className="flex justify-between pt-4 border-t border-zinc-700 text-xl font-bold text-orange-500">
          <span>Total</span>
          <span>
            IDR {total.toLocaleString('id-ID')}
          </span>
        </div>
      </div>

      <div className="space-y-4">
        <label className="block text-sm text-zinc-400 mb-2">
          Pilih Metode Pembayaran
        </label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="border border-orange-500 bg-orange-500/10 p-4 rounded-xl flex items-center justify-center gap-2 cursor-pointer">
            <CreditCard className="text-orange-500" />
            <span className="font-medium">QRIS</span>
          </div>
          <div className="border border-zinc-700 p-4 rounded-xl flex items-center justify-center gap-2 opacity-50 cursor-not-allowed">
            <Wallet />
            <span>E-Wallet</span>
          </div>
          <div className="border border-zinc-700 p-4 rounded-xl flex items-center justify-center gap-2 opacity-50 cursor-not-allowed">
            <Building2 />
            <span>Bank Transfer</span>
          </div>
        </div>
        <div className="text-xs text-center text-zinc-500 mt-2">
          *Metode lain sedang maintenance
        </div>
      </div>
    </motion.div>
  );
}