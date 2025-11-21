/* eslint-disable no-unused-vars */
import { useState } from 'react';
import { motion } from 'framer-motion';
import RegistrationForm from '../components/registration/RegistrationForm';
import SuccessPage from '../components/registration/SuccessPage';

export default function RegisterPage() {
  const [isSuccess, setIsSuccess] = useState(false);

  const handleRegistrationSuccess = () => {
    setIsSuccess(true);
  };

  const handleBackHome = () => {
    setIsSuccess(false);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 py-12 px-4 md:px-8 relative">
      {/* Back Button */}
      <div className="absolute top-8 left-4 md:left-8 z-50">
        <a
          href="/"
          className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m12 19-7-7 7-7"></path>
            <path d="M19 12H5"></path>
          </svg>
          <span className="hidden md:inline">Kembali</span>
        </a>
      </div>

      <div className="max-w-4xl mx-auto">
        {isSuccess ? (
          <SuccessPage onBackHome={handleBackHome} />
        ) : (
          <RegistrationForm onSuccess={handleRegistrationSuccess} />
        )}
      </div>
    </div>
  );
}