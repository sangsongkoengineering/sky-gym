"use client";

import { useState } from 'react';
import Link from 'next/link';
import { CheckCircle, Users, Star, Wifi, Utensils, Car, Waves } from 'lucide-react';

const rates = [
  {
    name: 'Weekday',
    price: 'Rp 1.800.000',
    per: '/ malam',
    days: 'Senin–Kamis',
    popular: false,
    includes: [
      'Sarapan untuk 2 orang',
      'Akses kolam renang pribadi',
      'Welcome drink & buah',
      'WiFi super cepat',
      'Air conditioning seluruh ruangan',
    ],
  },
  {
    name: 'Weekend',
    price: 'Rp 2.500.000',
    per: '/ malam',
    days: 'Jumat–Minggu',
    popular: true,
    includes: [
      'Semua fasilitas Weekday',
      'Sarapan untuk 4 orang',
      'Butler service 24 jam',
      'Dinner romantis 1x',
      'Airport transfer PP',
      'Late check-out (14.00)',
    ],
  },
  {
    name: 'Long Stay',
    price: 'Rp 1.400.000',
    per: '/ malam',
    days: 'Min. 5 malam',
    popular: false,
    includes: [
      'Semua fasilitas Weekend',
      'Daily breakfast & dinner',
      'Diskon 10% laundry',
      'Gratis 1 trip wisata',
      'Concierge pribadi',
      'Dekorasi kamar spesial',
    ],
  },
];

const amenities = [
  { icon: <Waves className="h-5 w-5" />, label: 'Private Pool' },
  { icon: <Wifi className="h-5 w-5" />, label: 'WiFi 100Mbps' },
  { icon: <Utensils className="h-5 w-5" />, label: 'Kitchen Lengkap' },
  { icon: <Car className="h-5 w-5" />, label: 'Parkir Luas' },
  { icon: <Users className="h-5 w-5" />, label: 'Kapasitas 8 Orang' },
  { icon: <Star className="h-5 w-5" />, label: 'AC & Water Heater' },
];

export default function IstanaMandalaKertiPage() {
  const [selectedRate, setSelectedRate] = useState('Weekend');
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    checkin: '',
    checkout: '',
    guests: '2',
    requests: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const rate = rates.find((r) => r.name === selectedRate);
    const msg = encodeURIComponent(
      `Halo Istana Mandala Kerti! 🏡\n\nSaya ingin melakukan reservasi villa:\n\n📌 Tarif: ${selectedRate} (${rate?.price}${rate?.per})\n👤 Nama: ${form.name}\n📅 Check-In: ${form.checkin}\n📅 Check-Out: ${form.checkout}\n👥 Tamu: ${form.guests} orang\n📱 No. HP: ${form.phone}\n📧 Email: ${form.email || '-'}\n📝 Permintaan: ${form.requests || '-'}`
    );
    window.open(`https://wa.me/6281234567890?text=${msg}`, '_blank');
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white">

      {/* ═══ HERO ═══ */}
      <div className="relative h-screen flex items-end overflow-hidden bg-amber-950">
        <img
          src="https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1920&q=80"
          alt="Istana Mandala Kerti"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-amber-950/90 via-amber-950/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-amber-950/90 to-transparent" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 pb-20">
          <div className="max-w-2xl">
            <nav className="flex items-center gap-2 text-xs text-white/40 mb-6 font-medium">
              <Link href="/" className="hover:text-white/70 transition">Home</Link>
              <span>/</span>
              <span>Villa</span>
              <span>/</span>
              <span className="text-amber-400 font-bold">Istana Mandala Kerti</span>
            </nav>
            <span className="inline-flex items-center gap-1.5 bg-amber-600 text-white text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-full mb-5">
              🏡 Luxury Private Villa
            </span>
            <h1 className="text-5xl md:text-7xl font-black text-white leading-tight mb-4 tracking-tight">
              Istana<br />
              <span className="text-amber-400">Mandala Kerti</span>
            </h1>
            <p className="text-lg text-amber-100/80 mb-8 max-w-lg leading-relaxed">
              Villa privat eksklusif dengan kolam renang pribadi, ketenangan alam, dan layanan butler 24 jam — surga sesungguhnya.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#booking" className="px-8 py-3.5 bg-amber-600 hover:bg-amber-500 text-white font-black rounded-full transition-all text-sm shadow-2xl hover:-translate-y-0.5">
                Reservasi Sekarang
              </a>
              <a href="#rates" className="px-8 py-3.5 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-bold rounded-full border border-white/25 text-sm transition-all">
                Lihat Tarif
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ═══ STATS BAR ═══ */}
      <div className="bg-amber-900 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-amber-800">
            {[
              { icon: '⭐', val: '5.0 / 5', sub: 'Rating Tamu' },
              { icon: '🏡', val: '8 Kamar', sub: 'Kapasitas Villa' },
              { icon: '🏊', val: 'Private', sub: 'Kolam Renang' },
              { icon: '🕐', val: '24 Jam', sub: 'Butler Service' },
            ].map((s) => (
              <div key={s.sub} className="flex items-center gap-4 py-6 px-6">
                <span className="text-3xl">{s.icon}</span>
                <div>
                  <div className="text-xl font-black">{s.val}</div>
                  <div className="text-amber-300 text-xs">{s.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ═══ ABOUT ═══ */}
      <div className="py-24 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-amber-600 font-black text-xs uppercase tracking-widest mb-3">Tentang Villa Kami</p>
            <h2 className="text-5xl font-black text-gray-900 leading-tight mb-6">
              Kemewahan yang<br />Tak Tertandingi di<br />
              <span className="text-amber-500">Alam Tropis</span>
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-8">
              Istana Mandala Kerti adalah villa mewah yang menggabungkan arsitektur tradisional Bali dengan sentuhan modern. Dikelilingi taman tropis dan kolam renang pribadi, villa ini menawarkan privasi dan ketenangan yang sesungguhnya untuk liburan impian Anda.
            </p>
            {/* Amenities */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {amenities.map((a) => (
                <div key={a.label} className="flex items-center gap-2.5 bg-amber-50 rounded-xl px-4 py-3 text-sm text-gray-700">
                  <span className="text-amber-600">{a.icon}</span>
                  <span className="font-semibold">{a.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Gallery */}
          <div className="grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1615880484746-a134be9a6ecf?auto=format&fit=crop&w=500&q=80" alt="" className="rounded-2xl w-full h-52 object-cover shadow-xl" />
            <img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=500&q=80" alt="" className="rounded-2xl w-full h-52 object-cover shadow-xl mt-8" />
            <img src="https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=500&q=80" alt="" className="rounded-2xl w-full h-52 object-cover shadow-xl -mt-8" />
            <img src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=500&q=80" alt="" className="rounded-2xl w-full h-52 object-cover shadow-xl" />
          </div>
        </div>
      </div>

      {/* ═══ GALLERY STRIP ═══ */}
      <div className="py-12 bg-stone-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-8">
            <p className="text-amber-600 font-black text-xs uppercase tracking-widest mb-2">Galeri Villa</p>
            <h2 className="text-3xl font-black text-gray-900">Setiap Sudut adalah Keindahan</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=500&q=80',
              'https://images.unsplash.com/photo-1615880484746-a134be9a6ecf?auto=format&fit=crop&w=500&q=80',
              'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=500&q=80',
              'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=500&q=80',
            ].map((src, i) => (
              <div key={i} className="overflow-hidden rounded-2xl group">
                <img src={src} alt="" className="w-full h-40 object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ═══ RATES ═══ */}
      <div id="rates" className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-amber-600 font-black text-xs uppercase tracking-widest mb-2">Tarif Menginap</p>
            <h2 className="text-4xl font-black text-gray-900">Harga Per Malam</h2>
            <p className="text-gray-400 mt-2 text-sm">Semua termasuk fasilitas villa secara penuh</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {rates.map((rate) => (
              <div
                key={rate.name}
                onClick={() => setSelectedRate(rate.name)}
                className={`relative bg-white rounded-3xl p-7 cursor-pointer transition-all duration-200 hover:-translate-y-1 ${
                  selectedRate === rate.name
                    ? 'ring-2 ring-amber-500 shadow-2xl shadow-amber-100'
                    : 'shadow-lg border border-gray-100 hover:shadow-xl'
                }`}
              >
                {rate.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-amber-600 text-white text-xs font-black uppercase tracking-wider px-5 py-1.5 rounded-full shadow-lg">
                      ✨ Terlaris
                    </span>
                  </div>
                )}
                <div className="mb-4 pt-2">
                  <h3 className="text-lg font-black text-gray-900 mb-0.5">{rate.name}</h3>
                  <p className="text-xs text-amber-600 font-bold mb-2">{rate.days}</p>
                  <div className="text-3xl font-black text-amber-600 leading-tight">{rate.price}</div>
                  <div className="text-gray-400 text-xs mt-0.5">{rate.per}</div>
                </div>
                <ul className="space-y-2.5 mb-7">
                  {rate.includes.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-gray-600">
                      <CheckCircle className="h-4 w-4 text-amber-500 mt-0.5 flex-shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <button
                  className={`w-full py-3 rounded-2xl text-sm font-black transition-all ${
                    selectedRate === rate.name
                      ? 'bg-amber-600 text-white shadow-lg shadow-amber-500/25'
                      : 'bg-amber-50 text-amber-700 hover:bg-amber-100'
                  }`}
                >
                  {selectedRate === rate.name ? '✓ Tarif Dipilih' : 'Pilih Tarif Ini'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ═══ BOOKING FORM ═══ */}
      <div id="booking" className="py-24 bg-stone-50">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-amber-600 font-black text-xs uppercase tracking-widest mb-2">Reservasi Villa</p>
            <h2 className="text-4xl font-black text-gray-900">Pesan Sekarang</h2>
            <p className="text-gray-400 mt-2 text-sm">Konfirmasi ketersediaan dalam 2 jam</p>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
            <div className="bg-amber-800 px-8 py-5 flex items-center justify-between">
              <div>
                <p className="text-amber-200 text-xs font-bold uppercase tracking-widest">Tarif Dipilih</p>
                <p className="text-white font-black text-xl leading-tight mt-0.5">{selectedRate}</p>
                <p className="text-amber-300 text-sm">Istana Mandala Kerti</p>
              </div>
              <a href="#rates" className="text-xs font-bold text-amber-200 hover:text-white border border-amber-700 hover:border-amber-500 px-3 py-1.5 rounded-full transition">
                Ganti Tarif
              </a>
            </div>

            {submitted ? (
              <div className="p-12 text-center">
                <div className="text-6xl mb-4">🥂</div>
                <h3 className="text-2xl font-black text-gray-900 mb-2">Reservasi Terkirim!</h3>
                <p className="text-gray-500 mb-6">Tim Istana Mandala Kerti akan segera menghubungi Anda untuk konfirmasi.</p>
                <button onClick={() => setSubmitted(false)} className="text-amber-600 font-bold text-sm hover:underline">Reservasi lagi</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-8 space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-black text-gray-500 uppercase tracking-wider mb-2">Nama Tamu *</label>
                    <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full border-2 border-gray-100 focus:border-amber-500 rounded-xl px-4 py-3 text-sm outline-none transition placeholder:text-gray-300"
                      placeholder="Nama Anda" />
                  </div>
                  <div>
                    <label className="block text-xs font-black text-gray-500 uppercase tracking-wider mb-2">No. WhatsApp *</label>
                    <input type="tel" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full border-2 border-gray-100 focus:border-amber-500 rounded-xl px-4 py-3 text-sm outline-none transition placeholder:text-gray-300"
                      placeholder="+62 8XX XXXX XXXX" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-black text-gray-500 uppercase tracking-wider mb-2">Email</label>
                  <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full border-2 border-gray-100 focus:border-amber-500 rounded-xl px-4 py-3 text-sm outline-none transition placeholder:text-gray-300"
                    placeholder="email@contoh.com" />
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-black text-gray-500 uppercase tracking-wider mb-2">Check-In *</label>
                    <input type="date" required value={form.checkin} onChange={(e) => setForm({ ...form, checkin: e.target.value })}
                      className="w-full border-2 border-gray-100 focus:border-amber-500 rounded-xl px-4 py-3 text-sm outline-none transition" />
                  </div>
                  <div>
                    <label className="block text-xs font-black text-gray-500 uppercase tracking-wider mb-2">Check-Out *</label>
                    <input type="date" required value={form.checkout} onChange={(e) => setForm({ ...form, checkout: e.target.value })}
                      className="w-full border-2 border-gray-100 focus:border-amber-500 rounded-xl px-4 py-3 text-sm outline-none transition" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-black text-gray-500 uppercase tracking-wider mb-2">Jumlah Tamu *</label>
                  <select value={form.guests} onChange={(e) => setForm({ ...form, guests: e.target.value })}
                    className="w-full border-2 border-gray-100 focus:border-amber-500 rounded-xl px-4 py-3 text-sm outline-none transition bg-white">
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                      <option key={n} value={n}>{n} Tamu</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-black text-gray-500 uppercase tracking-wider mb-2">Permintaan Khusus</label>
                  <textarea rows={3} value={form.requests} onChange={(e) => setForm({ ...form, requests: e.target.value })}
                    className="w-full border-2 border-gray-100 focus:border-amber-500 rounded-xl px-4 py-3 text-sm outline-none transition resize-none placeholder:text-gray-300"
                    placeholder="Dekorasi kamar, kebutuhan diet, acara khusus, dll..." />
                </div>
                <button type="submit"
                  className="w-full bg-amber-700 hover:bg-amber-800 active:scale-[0.98] text-white font-black py-4 rounded-2xl text-base transition-all shadow-xl shadow-amber-700/25 flex items-center justify-center gap-2">
                  <span>💬</span> Reservasi via WhatsApp
                </button>
                <p className="text-center text-xs text-gray-400">Tim kami akan mengkonfirmasi ketersediaan via WhatsApp dalam 2 jam.</p>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* ═══ CONTACT ═══ */}
      <div className="bg-amber-950 text-white py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {[
              { icon: '📞', title: 'WhatsApp', sub: '+62 812 3456 7890' },
              { icon: '📍', title: 'Lokasi Villa', sub: 'Istana Mandala Kerti, Bali' },
              { icon: '🕐', title: 'Check-In / Check-Out', sub: '14.00 / 12.00 WIB' },
            ].map((c) => (
              <div key={c.title}>
                <div className="w-14 h-14 bg-amber-600/25 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4">{c.icon}</div>
                <div className="font-black text-white text-base">{c.title}</div>
                <div className="text-amber-300 text-sm mt-1">{c.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
