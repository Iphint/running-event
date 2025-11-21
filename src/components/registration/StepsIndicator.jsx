/* eslint-disable no-unused-vars */
import { ArrowLeft } from 'lucide-react';

export default function StepsIndicator({ currentStep, onBack }) {
  const steps = [
    { id: 1, title: "Data Diri" },
    { id: 2, title: "Kategori" },
    { id: 3, title: "Pembayaran" },
  ];

  return (
    <div className="mb-12 text-center">
      <h1 className="text-3xl md:text-4xl font-bold font-poppins mb-4">
        Registrasi Peserta
      </h1>
      <div className="flex justify-center items-center gap-4">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                currentStep >= step.id
                  ? "bg-orange-500 text-white"
                  : "bg-zinc-800 text-zinc-500"
              }`}
            >
              {step.id}
            </div>
            <span
              className={`ml-2 text-sm font-medium hidden md:inline ${currentStep >= step.id ? "text-white" : "text-zinc-600"}`}
            >
              {step.title}
            </span>
            {index < steps.length - 1 && (
              <div
                className={`w-8 h-0.5 mx-4 ${currentStep > step.id ? "bg-orange-500" : "bg-zinc-800"}`}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}