import { useState } from 'react';
import { toast } from 'sonner';

export const useRegistration = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [ticketData, setTicketData] = useState(null);

  const nextStep = async (trigger) => {
    const isValid = await trigger();
    if (isValid) {
      if (currentStep === 2 && !selectedCategory) {
        toast.error("Pilih kategori lari terlebih dahulu");
        return;
      }
      setCurrentStep((prev) => prev + 1);
    }
  };

  const prevStep = () => {
    setCurrentStep((prev) => prev - 1);
  };

  const submitRegistration = async (data, selectedCategory) => {
    setIsSubmitting(true);
    try {
      const payload = {
        ...data,
        race_category: selectedCategory,
      };

      // Di sini Anda bisa mengganti dengan API Supabase nanti
      // Untuk sekarang, kita simulasi sukses
      console.log('Submitting registration:', payload);
      
      // Simulasi delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setTicketData(payload);
      setIsSuccess(true);
      toast.success("Pendaftaran berhasil!");
    } catch (error) {
      toast.error(error.message || "Gagal mendaftar");
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetRegistration = () => {
    setCurrentStep(1);
    setSelectedCategory(null);
    setIsSuccess(false);
    setTicketData(null);
  };

  return {
    currentStep,
    selectedCategory,
    isSubmitting,
    isSuccess,
    ticketData,
    setCurrentStep,
    setSelectedCategory,
    nextStep,
    prevStep,
    submitRegistration,
    resetRegistration,
  };
};