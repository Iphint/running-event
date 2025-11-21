/* eslint-disable no-unused-vars */
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import StepsIndicator from './StepsIndicator';
import PersonalInfoStep from './PersonalInfoStep';
import CategorySelectionStep from './CategorySelectionStep';
import PaymentStep from './PaymentStep';
import { useRegistration } from '../../hooks/useRegistration';

export default function RegistrationForm({ onSuccess }) {
  const {
    currentStep,
    selectedCategory,
    isSubmitting,
    isSuccess,
    setCurrentStep,
    setSelectedCategory,
    nextStep,
    prevStep,
    submitRegistration,
    resetRegistration,
  } = useRegistration();

  const {
    register,
    handleSubmit,
    formState: { errors },
    trigger,
    getValues,
  } = useForm();

  const onSubmit = async (data) => {
    await submitRegistration(data, selectedCategory);
    if (onSuccess) onSuccess();
  };

  if (isSuccess) {
    return null;
  }

  return (
    <div className="bg-zinc-900/50 border border-white/5 rounded-3xl p-6 md:p-10 backdrop-blur-sm">
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-8">
          <StepsIndicator 
            currentStep={currentStep} 
            onBack={currentStep > 1 ? prevStep : null} 
          />
        </div>

        <AnimatePresence mode="wait">
          {currentStep === 1 && (
            <PersonalInfoStep 
              register={register} 
              errors={errors} 
              trigger={trigger} 
            />
          )}

          {currentStep === 2 && (
            <CategorySelectionStep 
              selectedCategory={selectedCategory} 
              onSelectCategory={setSelectedCategory} 
            />
          )}

          {currentStep === 3 && (
            <PaymentStep 
              selectedCategory={selectedCategory} 
            />
          )}
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-12 pt-6 border-t border-white/5">
          {currentStep > 1 ? (
            <button
              type="button"
              onClick={prevStep}
              className="px-6 py-3 rounded-xl border border-zinc-700 hover:bg-zinc-800 text-white font-medium transition-all flex items-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m12 19-7-7 7-7"></path>
                <path d="M19 12H5"></path>
              </svg>
              Sebelumnya
            </button>
          ) : (
            <div></div>
          )}

          {currentStep < 3 ? (
            <button
              type="button"
              onClick={() => nextStep(trigger)}
              className="px-8 py-3 rounded-xl bg-white text-black hover:bg-zinc-200 font-bold transition-all flex items-center gap-2"
            >
              Lanjut 
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14"></path>
                <path d="m12 5 7 7-7 7"></path>
              </svg>
            </button>
          ) : (
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-8 py-3 rounded-xl bg-linear-to-r from-orange-600 to-red-600 text-white font-bold hover:shadow-lg hover:shadow-orange-500/20 transition-all flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>Processing...</>
              ) : (
                <>
                  Bayar & Daftar 
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                  </svg>
                </>
              )}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}