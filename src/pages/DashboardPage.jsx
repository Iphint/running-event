/* eslint-disable no-unused-vars */
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { QrCode, Download, User, Mail, Phone, Calendar, MapPin, Timer } from 'lucide-react';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

const mockParticipant = {
  id: "1",
  full_name: "Budi Santoso",
  email: "budi.santoso@example.com",
  phone: "+62 812 3456 7890",
  date_of_birth: "1990-05-15",
  gender: "L",
  city: "Jakarta",
  race_category: "10k",
  bib_number: "RBL-2024-00123",
  start_time: "06:00 AM",
  start_location: "Monumen Nasional",
  event_name: "RUN BEYOND LIMITS 2024",
  event_date: "2024-11-17"
};

export default function DashboardPage() {
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleDownloadTicket = () => {
    toast.success("Tiket PDF sedang diunduh...");
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-white py-8 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-zinc-800">
              Dashboard Peserta
            </h1>
            <p className="text-zinc-600">
              Informasi lengkap Anda sebagai peserta lomba
            </p>
          </div>
          <button
            onClick={() => navigate("/")}
            className="px-4 py-2 border border-zinc-300 rounded-lg text-zinc-700 hover:bg-zinc-100 transition-colors"
          >
            Kembali ke Beranda
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Personal Info & Race Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Personal Info Card */}
            <div className="bg-white border border-zinc-200 rounded-xl p-6 shadow-sm">
              <h2 className="text-xl font-bold text-zinc-800 mb-4">
                Detail Pribadi
              </h2>
              <p className="text-zinc-600 mb-6">
                Informasi dasar Anda sebagai peserta.
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <div className="font-semibold text-zinc-700 mb-1">
                    Nama Lengkap
                  </div>
                  <div className="text-zinc-900">
                    {mockParticipant.full_name}
                  </div>
                </div>
                <div>
                  <div className="font-semibold text-zinc-700 mb-1">Email</div>
                  <div className="text-zinc-900">{mockParticipant.email}</div>
                </div>
                <div>
                  <div className="font-semibold text-zinc-700 mb-1">
                    Telepon
                  </div>
                  <div className="text-zinc-900">{mockParticipant.phone}</div>
                </div>
                <div>
                  <div className="font-semibold text-zinc-700 mb-1">
                    Tanggal Lahir
                  </div>
                  <div className="text-zinc-900">
                    {new Date(mockParticipant.date_of_birth).toLocaleDateString(
                      "id-ID"
                    )}
                  </div>
                </div>
                <div>
                  <div className="font-semibold text-zinc-700 mb-1">
                    Jenis Kelamin
                  </div>
                  <div className="text-zinc-900">
                    {mockParticipant.gender === "L" ? "Laki-laki" : "Perempuan"}
                  </div>
                </div>
                <div>
                  <div className="font-semibold text-zinc-700 mb-1">
                    Kota Asal
                  </div>
                  <div className="text-zinc-900">{mockParticipant.city}</div>
                </div>
              </div>
            </div>

            {/* Race Info Card */}
            <div className="bg-white border border-zinc-200 rounded-xl p-6 shadow-sm">
              <h2 className="text-xl font-bold text-zinc-800 mb-4">
                Informasi Lomba
              </h2>
              <p className="text-zinc-600 mb-6">
                Detail kategori lomba yang Anda ikuti.
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <div className="font-semibold text-zinc-700 mb-1">
                    Kategori Lomba
                  </div>
                  <div className="text-zinc-900">10K Challenge</div>
                </div>
                <div>
                  <div className="font-semibold text-zinc-700 mb-1">
                    Nomor BIB
                  </div>
                  <div className="text-zinc-900">
                    {mockParticipant.bib_number}
                  </div>
                </div>
                <div>
                  <div className="font-semibold text-zinc-700 mb-1">
                    Waktu Start
                  </div>
                  <div className="text-zinc-900">
                    {mockParticipant.start_time}
                  </div>
                </div>
                <div>
                  <div className="font-semibold text-zinc-700 mb-1">
                    Lokasi Start
                  </div>
                  <div className="text-zinc-900">
                    {mockParticipant.start_location}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Ticket Card */}
          <div className="lg:col-span-1">
            <div className="bg-orange-50 border border-orange-200 rounded-xl p-6 shadow-sm">
              <h2 className="text-xl font-bold text-orange-800 mb-2">
                Tiket Digital Anda
              </h2>
              <p className="text-orange-600 mb-6">
                Silakan tunjukkan tiket ini saat check-in.
              </p>

              <div className="text-center mb-6">
                <h3 className="text-lg font-bold text-orange-800 mb-4">
                  {mockParticipant.event_name}
                </h3>

                <div className="bg-white p-4 rounded-lg mb-4">
                  <QrCode className="w-full h-48 mx-auto text-orange-600" />
                </div>

                <div className="text-sm font-mono text-orange-700 mb-4">
                  BIB: {mockParticipant.bib_number}
                </div>

                <div className="bg-white rounded-full px-4 py-2 inline-block mb-4">
                  <span className="font-bold text-orange-800">
                    10K Challenge
                  </span>
                </div>

                <div className="text-xs text-orange-600">
                  Nama: {mockParticipant.full_name}
                  <br />
                  Tanggal:{" "}
                  {new Date(mockParticipant.event_date).toLocaleDateString(
                    "id-ID"
                  )}
                </div>
              </div>

              <button
                onClick={handleDownloadTicket}
                className="w-full py-3 bg-white border border-orange-300 rounded-lg text-orange-800 font-medium hover:bg-orange-100 transition-colors flex items-center justify-center gap-2"
              >
                <Download size={18} />
                Unduh Tiket (PDF)
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
