"use client";

import { useState } from 'react';
import Link from 'next/link';
import { CheckCircle, Clock, Zap } from 'lucide-react';

const packages = [
  {
    name: 'Beginner Ride',
    price: 'Rp 185.000',
    duration: '2 Jam',
    popular: false,
    rapids: 'Kelas II–III',
    features: [
      'Helm & pelampung standar',
      'Paddle & drysuit',
      'Guide profesional',
      'Snack & minuman',
      'Foto dokumentasi',
    ],
  },
  {
    name: 'Adventure Ride',
    price: 'Rp 295.000',
    duration: '3,5 Jam',
    popular: true,
    rapids: 'Kelas III–IV',
    features: [
      'Semua fasilitas Beginner',
      'Makan siang prasmanan',
      'Transport PP',
      'Video action kamera',
      'Sertifikat petualang',
    ],
  },
  {
    name: 'Extreme Ride',
    price: 'Rp 450.000',
    duration: '5 Jam',
    popular: false,
    rapids: 'Kelas IV–V',
    features: [
      'Semua fasilitas Adventure',
      'Jalur rapids terpanjang',
      'Rescue team standby',
      'Asuransi perjalanan',
      'GoPro rental termasuk',
      'BBQ dinner after-trip',
    ],
  },
];

export default function ObechAvonturPage() {
  const [selectedPkg, setSelectedPkg] = useState('Adventure Ride');
  const [form, setForm] = useState({ name: '', email: '', phone: '', date: '', pax: '4', level: 'Pemula', notes: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const pkg = packages.find((p) => p.name === selectedPkg);
    const msg = encodeURIComponent(
      `Halo Obech Avontur! 🌊\n\nSaya ingin booking rafting:\n\n📌 Paket: ${selectedPkg} (${pkg?.price})\n👤 Nama: ${form.name}\n📅 Tanggal: ${form.date}\n👥 Jumlah: ${form.pax} orang\n🎯 Pengalaman: ${form.level}\n📱 No. HP: ${form.phone}\n📧 Email: ${form.email || '-'}\n📝 Catatan: ${form.notes || '-'}`
    );
    window.open(`https://wa.me/6281234567890?text=${msg}`, '_blank');
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white">

      {/* ═══ HERO ═══ */}
      <div className="relative h-screen flex items-end overflow-hidden bg-blue-950">
        <img
          src="https://images.unsplash.com/photo-1530866495561-507c9faab2ed?auto=format&fit=crop&w=1920&q=80"
          alt="Obech Avontur Rafting"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/90 via-blue-950/60 to-blue-900/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 to-transparent" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 pb-20">
          <div className="max-w-2xl">
            <nav className="flex items-center gap-2 text-xs text-white/40 mb-6 font-medium">
              <Link href="/" className="hover:text-white/70 transition">Home</Link>
              <span>/</span>
              <span>Rafting</span>
              <span>/</span>
              <span className="text-orange-400 font-bold">Obech Avontur</span>
            </nav>
            <span className="inline-flex items-center gap-1.5 bg-orange-500 text-white text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-full mb-5">
              🌊 Whitewater Rafting
            </span>
            <h1 className="text-6xl md:text-8xl font-black text-white leading-none mb-4 tracking-tight">
              Obech<br />
              <span className="text-orange-400">Avontur</span>
            </h1>
            <p className="text-lg text-gray-300 mb-8 max-w-lg leading-relaxed">
              Rasakan derasnya arus, taklukkan jeram-jeram menantang bersama tim profesional Obech Avontur.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#booking" className="px-8 py-3.5 bg-orange-500 hover:bg-orange-400 text-white font-black rounded-full transition-all text-sm shadow-2xl hover:-translate-y-0.5">
                Pesan Sekarang
              </a>
              <a href="#packages" className="px-8 py-3.5 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-bold rounded-full border border-white/25 text-sm transition-all">
                Lihat Paket
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ═══ STATS BAR ═══ */}
      <div className="bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-blue-800">
            {[
              { icon: '⭐', val: '4.9 / 5', sub: 'Rating Peserta' },
              { icon: '🚣', val: '8.000+', sub: 'Peserta Sukses' },
              { icon: '🏆', val: 'Grade V', sub: 'Jeram Terberat' },
              { icon: '🛡️', val: '0 Insiden', sub: 'Safety Record' },
            ].map((s) => (
              <div key={s.sub} className="flex items-center gap-4 py-6 px-6">
                <span className="text-3xl">{s.icon}</span>
                <div>
                  <div className="text-xl font-black">{s.val}</div>
                  <div className="text-blue-300 text-xs">{s.sub}</div>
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
            <p className="text-orange-500 font-black text-xs uppercase tracking-widest mb-3">Tentang Obech Avontur</p>
            <h2 className="text-5xl font-black text-gray-900 leading-tight mb-6">
              Conquer the<br />Rapids with<br />
              <span className="text-orange-500">Professionals</span>
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-8">
              Obech Avontur adalah operator rafting profesional dengan reputasi terbaik. Kami menawarkan pengalaman arung jeram yang memacu adrenalin sekaligus tetap mengutamakan keselamatan dengan standar internasional. Cocok untuk pemula hingga profesional.
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                'Guide bersertifikat FAJI / IRF',
                'Perahu karet kelas komersial',
                'Helm & life vest standar internasional',
                'Rescue kayaker standby',
                'Rasio guide 1:6 per perahu',
                'Briefing keselamatan 45 menit',
              ].map((f) => (
                <div key={f} className="flex items-center gap-2.5 text-gray-700 text-sm">
                  <CheckCircle className="h-4 w-4 text-orange-500 flex-shrink-0" />
                  <span>{f}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1530866495561-507c9faab2ed?auto=format&fit=crop&w=500&q=80" alt="" className="rounded-2xl w-full h-52 object-cover shadow-xl" />
            <img src="https://images.unsplash.com/photo-1533692328991-08159ff19fca?auto=format&fit=crop&w=500&q=80" alt="" className="rounded-2xl w-full h-52 object-cover shadow-xl mt-8" />
            <img src="https://images.unsplash.com/photo-1605101100278-5d1deb2b6498?auto=format&fit=crop&w=500&q=80" alt="" className="rounded-2xl w-full h-52 object-cover shadow-xl -mt-8" />
            <img src="https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?auto=format&fit=crop&w=500&q=80" alt="" className="rounded-2xl w-full h-52 object-cover shadow-xl" />
          </div>
        </div>
      </div>

      {/* ═══ PACKAGES ═══ */}
      <div id="packages" className="py-20 bg-blue-50">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-orange-500 font-black text-xs uppercase tracking-widest mb-2">Paket Rafting</p>
            <h2 className="text-4xl font-black text-gray-900">Semua Level Tersedia</h2>
            <p className="text-gray-400 mt-2 text-sm">Dari pemula hingga ekstrem — ada paket untuk Anda</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {packages.map((pkg) => (
              <div
                key={pkg.name}
                onClick={() => setSelectedPkg(pkg.name)}
                className={`relative bg-white rounded-3xl p-7 cursor-pointer transition-all duration-200 hover:-translate-y-1 ${
                  selectedPkg === pkg.name
                    ? 'ring-2 ring-orange-500 shadow-2xl shadow-orange-100'
                    : 'shadow-lg border border-gray-100 hover:shadow-xl'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-orange-500 text-white text-xs font-black uppercase tracking-wider px-5 py-1.5 rounded-full shadow-lg">
                      🔥 Terpopuler
                    </span>
                  </div>
                )}
                <div className="mb-4 pt-2">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-lg font-black text-gray-900">{pkg.name}</h3>
                    <span className="text-xs font-bold bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full flex items-center gap-1">
                      <Zap className="h-3 w-3" />{pkg.rapids}
                    </span>
                  </div>
                  <div className="text-3xl font-black text-orange-500 leading-tight">{pkg.price}</div>
                  <div className="flex items-center gap-1.5 text-gray-400 text-xs mt-1.5">
                    <Clock className="h-3 w-3" />
                    <span>{pkg.duration}</span>
                  </div>
                </div>
                <ul className="space-y-2.5 mb-7">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-gray-600">
                      <CheckCircle className="h-4 w-4 text-orange-400 mt-0.5 flex-shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <button
                  className={`w-full py-3 rounded-2xl text-sm font-black transition-all ${
                    selectedPkg === pkg.name
                      ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/25'
                      : 'bg-orange-50 text-orange-700 hover:bg-orange-100'
                  }`}
                >
                  {selectedPkg === pkg.name ? '✓ Paket Dipilih' : 'Pilih Paket Ini'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ═══ BOOKING FORM ═══ */}
      <div id="booking" className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-orange-500 font-black text-xs uppercase tracking-widest mb-2">Reservasi</p>
            <h2 className="text-4xl font-black text-gray-900">Booking Rafting</h2>
            <p className="text-gray-400 mt-2 text-sm">Konfirmasi dalam 1×24 jam — siap terjun!</p>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
            <div className="bg-blue-900 px-8 py-5 flex items-center justify-between">
              <div>
                <p className="text-blue-300 text-xs font-bold uppercase tracking-widest">Paket Dipilih</p>
                <p className="text-white font-black text-xl leading-tight mt-0.5">{selectedPkg}</p>
                <p className="text-orange-400 text-sm">Obech Avontur Rafting</p>
              </div>
              <a href="#packages" className="text-xs font-bold text-blue-300 hover:text-white border border-blue-700 hover:border-blue-500 px-3 py-1.5 rounded-full transition">
                Ganti Paket
              </a>
            </div>

            {submitted ? (
              <div className="p-12 text-center">
                <div className="text-6xl mb-4">🎉</div>
                <h3 className="text-2xl font-black text-gray-900 mb-2">Pesanan Terkirim!</h3>
                <p className="text-gray-500 mb-6">Tim Obech Avontur akan segera menghubungi Anda!</p>
                <button onClick={() => setSubmitted(false)} className="text-orange-500 font-bold text-sm hover:underline">Kirim lagi</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-8 space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-black text-gray-500 uppercase tracking-wider mb-2">Nama Lengkap *</label>
                    <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full border-2 border-gray-100 focus:border-orange-500 rounded-xl px-4 py-3 text-sm outline-none transition placeholder:text-gray-300"
                      placeholder="Nama Anda" />
                  </div>
                  <div>
                    <label className="block text-xs font-black text-gray-500 uppercase tracking-wider mb-2">No. WhatsApp *</label>
                    <input type="tel" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full border-2 border-gray-100 focus:border-orange-500 rounded-xl px-4 py-3 text-sm outline-none transition placeholder:text-gray-300"
                      placeholder="+62 8XX XXXX XXXX" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-black text-gray-500 uppercase tracking-wider mb-2">Email</label>
                  <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full border-2 border-gray-100 focus:border-orange-500 rounded-xl px-4 py-3 text-sm outline-none transition placeholder:text-gray-300"
                    placeholder="email@contoh.com" />
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-black text-gray-500 uppercase tracking-wider mb-2">Tanggal *</label>
                    <input type="date" required value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="w-full border-2 border-gray-100 focus:border-orange-500 rounded-xl px-4 py-3 text-sm outline-none transition" />
                  </div>
                  <div>
                    <label className="block text-xs font-black text-gray-500 uppercase tracking-wider mb-2">Jumlah Peserta *</label>
                    <select value={form.pax} onChange={(e) => setForm({ ...form, pax: e.target.value })}
                      className="w-full border-2 border-gray-100 focus:border-orange-500 rounded-xl px-4 py-3 text-sm outline-none transition bg-white">
                      {[2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 20].map((n) => (
                        <option key={n} value={n}>{n} Orang</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-black text-gray-500 uppercase tracking-wider mb-2">Pengalaman Rafting</label>
                  <select value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value })}
                    className="w-full border-2 border-gray-100 focus:border-orange-500 rounded-xl px-4 py-3 text-sm outline-none transition bg-white">
                    <option>Pemula (Belum pernah)</option>
                    <option>Pernah 1–2 kali</option>
                    <option>Berpengalaman</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-black text-gray-500 uppercase tracking-wider mb-2">Catatan Khusus</label>
                  <textarea rows={3} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    className="w-full border-2 border-gray-100 focus:border-orange-500 rounded-xl px-4 py-3 text-sm outline-none transition resize-none placeholder:text-gray-300"
                    placeholder="Kondisi kesehatan, permintaan khusus, dll..." />
                </div>
                <button type="submit"
                  className="w-full bg-orange-500 hover:bg-orange-600 active:scale-[0.98] text-white font-black py-4 rounded-2xl text-base transition-all shadow-xl shadow-orange-500/25 flex items-center justify-center gap-2">
                  <span>💬</span> Kirim via WhatsApp
                </button>
                <p className="text-center text-xs text-gray-400">Anda akan diarahkan ke WhatsApp untuk konfirmasi booking.</p>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* ═══ CONTACT ═══ */}
      <div className="bg-blue-950 text-white py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {[
              { icon: '📞', title: 'WhatsApp', sub: '+62 812 3456 7890' },
              { icon: '📍', title: 'Start Point', sub: 'Obech Avontur River Base' },
              { icon: '🕐', title: 'Jam Operasional', sub: 'Setiap Hari 07.00–16.00 WIB' },
            ].map((c) => (
              <div key={c.title}>
                <div className="w-14 h-14 bg-orange-500/20 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4">{c.icon}</div>
                <div className="font-black text-white text-base">{c.title}</div>
                <div className="text-blue-300 text-sm mt-1">{c.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
