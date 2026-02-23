"use client";

import { useState } from 'react';
import { Plane, Hotel, Map, Calendar } from 'lucide-react';

export default function BookingPage() {
  const [bookingType, setBookingType] = useState('flight');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Terima kasih! Permintaan pemesanan Anda telah diterima. Kami akan segera menghubungi Anda.');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">Formulir Pemesanan</h1>
      
      <div className="bg-white shadow rounded-lg p-6 mb-8">
        <div className="flex justify-center space-x-4 mb-8">
          <button
            onClick={() => setBookingType('flight')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-full ${
              bookingType === 'flight' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <Plane size={20} />
            <span>Pesawat</span>
          </button>
          <button
            onClick={() => setBookingType('hotel')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-full ${
              bookingType === 'hotel' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <Hotel size={20} />
            <span>Hotel</span>
          </button>
          <button
            onClick={() => setBookingType('tour')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-full ${
              bookingType === 'tour' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <Map size={20} />
            <span>Tour</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                Nama Lengkap
              </label>
              <input
                type="text"
                id="name"
                required
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                type="email"
                id="email"
                required
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
                Nomor Telepon / WhatsApp
              </label>
              <input
                type="tel"
                id="phone"
                required
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              />
            </div>
            <div>
              <label htmlFor="date" className="block text-sm font-medium text-gray-700">
                Tanggal Keberangkatan / Check-in
              </label>
              <input
                type="date"
                id="date"
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              />
            </div>
          </div>

          <div>
            <label htmlFor="destination" className="block text-sm font-medium text-gray-700">
              Tujuan / Nama Hotel / Paket
            </label>
            <input
              type="text"
              id="destination"
              placeholder={bookingType === 'flight' ? 'Misal: Jakarta ke Bali' : bookingType === 'hotel' ? 'Misal: Hotel Mulia Jakarta' : 'Misal: Paket Tour Labuan Bajo 3H2M'}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            />
          </div>

          <div>
             <label htmlFor="pax" className="block text-sm font-medium text-gray-700">
                Jumlah Penumpang / Tamu
              </label>
             <input
                type="number"
                id="pax"
                min="1"
                required
                className="mt-1 block w-32 border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              />
          </div>

          <div>
            <label htmlFor="notes" className="block text-sm font-medium text-gray-700">
              Catatan Tambahan
            </label>
            <textarea
              id="notes"
              rows={4}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="Jelaskan kebutuhan khusus Anda..."
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="inline-flex justify-center py-2 px-6 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Kirim Pemesanan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
