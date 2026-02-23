"use client";

import { useState } from 'react';
import Link from 'next/link';
import { CheckCircle, Clock, Users, ShieldCheck } from 'lucide-react';

const packages = [
  {
    name: 'Starter Canyon',
    price: 'Rp 350.000',
    duration: '4 Jam',
    popular: false,
    features: [
      'Perlengkapan safety standar',
      'Guide bersertifikat',
      'Snack & air mineral',
      'Foto dokumentasi',
    ],
  },
  {
    name: 'Premium Canyon',
    price: 'Rp 550.000',
    duration: '7 Jam',
    popular: true,
    features: [
      'Semua fasilitas Starter',
      'Makan siang premium',
      'Transport antar-jemput',
      'Video dokumentasi HD',
      'Sertifikat peserta resmi',
    ],
  },
  {
    name: 'All-Inclusive',
    price: 'Rp 850.000',
    duration: 'Full Day',
    popular: false,
    features: [
      'Semua fasilitas Premium',
      'Eksplorasi 2 jalur canyon',
      'Asuransi perjalanan',
      'Jersey souvenir eksklusif',
      'Album foto digital cetak',
      'Prioritas booking',
    ],
  },
];

export default function ColebCanyoningPage() {
  const [selectedPkg, setSelectedPkg] = useState('Premium Canyon');
  const [form, setForm] = useState({ name: '', email: '', phone: '', date: '', pax: '2', notes: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const pkg = packages.find((p) => p.name === selectedPkg);
    const msg = encodeURIComponent(
      `Halo Coleb Canyoning! 🏔️\n\nSaya ingin melakukan booking:\n\n📌 Paket: ${selectedPkg} (${pkg?.price})\n👤 Nama: ${form.name}\n📅 Tanggal: ${form.date}\n👥 Jumlah: ${form.pax} orang\n📱 No. HP: ${form.phone}\n📧 Email: ${form.email || '-'}\n📝 Catatan: ${form.notes || '-'}`
    );
    window.open(`https://wa.me/6281234567890?text=${msg}`, '_blank');
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white">

      {/* ═══ HERO ═══ */}
      <div className="relative h-screen flex items-end overflow-hidden bg-gray-950">
        <img
          src="https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?auto=format&fit=crop&w=1920&q=80"
          alt="Coleb Canyoning"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 pb-20">
          <div className="max-w-2xl">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-xs text-white/40 mb-6 font-medium">
              <Link href="/" className="hover:text-white/70 transition">Home</Link>
              <span>/</span>
              <span>Canyoning</span>
              <span>/</span>
              <span className="text-emerald-400 font-bold">Coleb</span>
            </nav>

            <span className="inline-flex items-center gap-1.5 bg-emerald-500 text-white text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-full mb-5">
              🏔️ Canyoning Adventure
            </span>
            <h1 className="text-6xl md:text-8xl font-black text-white leading-none mb-4 tracking-tight">
              Coleb<br />
              <span className="text-emerald-400">Canyoning</span>
            </h1>
            <p className="text-lg text-gray-300 mb-8 max-w-lg leading-relaxed">
              Petualangan canyon & air terjun kelas dunia bersama guide profesional bersertifikat internasional.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#booking"
                className="px-8 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-black rounded-full transition-all text-sm shadow-2xl shadow-emerald-950/60 hover:-translate-y-0.5"
              >
                Pesan Sekarang
              </a>
              <a
                href="#packages"
                className="px-8 py-3.5 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-bold rounded-full border border-white/25 text-sm transition-all"
              >
                Lihat Paket
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ═══ STATS BAR ═══ */}
      <div className="bg-emerald-800 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-emerald-700/60">
            {[
              { icon: '⭐', val: '4.9 / 5', sub: 'Rating Peserta' },
              { icon: '👥', val: '2.000+', sub: 'Peserta Berhasil' },
              { icon: '🛡️', val: '100%', sub: 'Safety Record' },
              { icon: '🏅', val: '8 Tahun', sub: 'Berpengalaman' },
            ].map((s) => (
              <div key={s.sub} className="flex items-center gap-4 py-6 px-6">
                <span className="text-3xl">{s.icon}</span>
                <div>
                  <div className="text-xl font-black">{s.val}</div>
                  <div className="text-emerald-300 text-xs">{s.sub}</div>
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
            <p className="text-emerald-600 font-black text-xs uppercase tracking-widest mb-3">Tentang Coleb Canyoning</p>
            <h2 className="text-5xl font-black text-gray-900 leading-tight mb-6">
              Spesialis Canyon<br />& Waterfall<br />
              <span className="text-emerald-500">Kelas Dunia</span>
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-8">
              Coleb Canyoning adalah agen petualangan canyon terpercaya dengan standar keamanan internasional. Kami menghadirkan pengalaman menuruni air terjun, menavigasi celah sempit tebing, dan berenang di kolam alami yang memukau — semua dengan keselamatan sebagai prioritas utama.
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                'Guide bersertifikat IGES / SRT',
                'Perlengkapan safety kelas A',
                'Briefing & latihan pra-aktivitas',
                'Rasio guide 1:4 peserta',
                'Asuransi setiap peserta',
                'Jalur canyon tersertifikasi',
              ].map((f) => (
                <div key={f} className="flex items-center gap-2.5 text-gray-700 text-sm">
                  <CheckCircle className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                  <span>{f}</span>
                </div>
              ))}
            </div>
          </div>
          {/* Image grid */}
          <div className="grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=500&q=80" alt="" className="rounded-2xl w-full h-52 object-cover shadow-xl" />
            <img src="https://images.unsplash.com/photo-1551524164-6cf2ac531803?auto=format&fit=crop&w=500&q=80" alt="" className="rounded-2xl w-full h-52 object-cover shadow-xl mt-8" />
            <img src="https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?auto=format&fit=crop&w=500&q=80" alt="" className="rounded-2xl w-full h-52 object-cover shadow-xl -mt-8" />
            <img src="https://images.unsplash.com/photo-1520209759809-a9bcb6cb3241?auto=format&fit=crop&w=500&q=80" alt="" className="rounded-2xl w-full h-52 object-cover shadow-xl" />
          </div>
        </div>
      </div>

      {/* ═══ PACKAGES ═══ */}
      <div id="packages" className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-emerald-600 font-black text-xs uppercase tracking-widest mb-2">Paket Pilihan</p>
            <h2 className="text-4xl font-black text-gray-900">Harga Terjangkau,<br />Pengalaman Luar Biasa</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {packages.map((pkg) => (
              <div
                key={pkg.name}
                onClick={() => setSelectedPkg(pkg.name)}
                className={`relative bg-white rounded-3xl p-7 cursor-pointer transition-all duration-200 hover:-translate-y-1 ${
                  selectedPkg === pkg.name
                    ? 'ring-2 ring-emerald-500 shadow-2xl shadow-emerald-100'
                    : 'shadow-lg border border-gray-100 hover:shadow-xl'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-emerald-600 text-white text-xs font-black uppercase tracking-wider px-5 py-1.5 rounded-full shadow-lg">
                      ⭐ Terpopuler
                    </span>
                  </div>
                )}
                <div className="mb-5 pt-2">
                  <h3 className="text-lg font-black text-gray-900 mb-1">{pkg.name}</h3>
                  <div className="text-3xl font-black text-emerald-600 leading-tight">{pkg.price}</div>
                  <div className="flex items-center gap-1.5 text-gray-400 text-xs mt-1.5">
                    <Clock className="h-3 w-3" />
                    <span>{pkg.duration}</span>
                  </div>
                </div>
                <ul className="space-y-2.5 mb-7">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-gray-600">
                      <CheckCircle className="h-4 w-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <button
                  className={`w-full py-3 rounded-2xl text-sm font-black transition-all ${
                    selectedPkg === pkg.name
                      ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/25'
                      : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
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
            <p className="text-emerald-600 font-black text-xs uppercase tracking-widest mb-2">Reservasi</p>
            <h2 className="text-4xl font-black text-gray-900">Booking Sekarang</h2>
            <p className="text-gray-400 mt-2 text-sm">Tim kami siap merespons dalam 1×24 jam</p>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
            {/* Header bar */}
            <div className="bg-emerald-700 px-8 py-5 flex items-center justify-between">
              <div>
                <p className="text-emerald-200 text-xs font-bold uppercase tracking-widest">Paket Dipilih</p>
                <p className="text-white font-black text-xl leading-tight mt-0.5">{selectedPkg}</p>
                <p className="text-emerald-300 text-sm">Coleb Canyoning</p>
              </div>
              <a href="#packages" className="text-xs font-bold text-emerald-200 hover:text-white border border-emerald-600 hover:border-emerald-400 px-3 py-1.5 rounded-full transition">
                Ganti Paket
              </a>
            </div>

            {submitted ? (
              <div className="p-12 text-center">
                <div className="text-6xl mb-4">🎉</div>
                <h3 className="text-2xl font-black text-gray-900 mb-2">Pesanan Terkirim!</h3>
                <p className="text-gray-500 mb-6">Silakan cek WhatsApp Anda. Tim Coleb Canyoning akan segera membalas.</p>
                <button onClick={() => setSubmitted(false)} className="text-emerald-600 font-bold text-sm hover:underline">
                  Kirim pesanan lagi
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-8 space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-black text-gray-500 uppercase tracking-wider mb-2">Nama Lengkap *</label>
                    <input
                      type="text" required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full border-2 border-gray-100 focus:border-emerald-500 rounded-xl px-4 py-3 text-sm outline-none transition placeholder:text-gray-300"
                      placeholder="Nama Anda"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-black text-gray-500 uppercase tracking-wider mb-2">No. WhatsApp *</label>
                    <input
                      type="tel" required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full border-2 border-gray-100 focus:border-emerald-500 rounded-xl px-4 py-3 text-sm outline-none transition placeholder:text-gray-300"
                      placeholder="+62 8XX XXXX XXXX"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-black text-gray-500 uppercase tracking-wider mb-2">Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full border-2 border-gray-100 focus:border-emerald-500 rounded-xl px-4 py-3 text-sm outline-none transition placeholder:text-gray-300"
                    placeholder="email@contoh.com"
                  />
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-black text-gray-500 uppercase tracking-wider mb-2">Tanggal *</label>
                    <input
                      type="date" required
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="w-full border-2 border-gray-100 focus:border-emerald-500 rounded-xl px-4 py-3 text-sm outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-black text-gray-500 uppercase tracking-wider mb-2">Jumlah Peserta *</label>
                    <select
                      value={form.pax}
                      onChange={(e) => setForm({ ...form, pax: e.target.value })}
                      className="w-full border-2 border-gray-100 focus:border-emerald-500 rounded-xl px-4 py-3 text-sm outline-none transition bg-white"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((n) => (
                        <option key={n} value={n}>{n} Orang</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-black text-gray-500 uppercase tracking-wider mb-2">Catatan Khusus</label>
                  <textarea
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    className="w-full border-2 border-gray-100 focus:border-emerald-500 rounded-xl px-4 py-3 text-sm outline-none transition resize-none placeholder:text-gray-300"
                    placeholder="Permintaan khusus, kondisi fisik, alergi, dll..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white font-black py-4 rounded-2xl text-base transition-all shadow-xl shadow-emerald-500/20 flex items-center justify-center gap-2"
                >
                  <span>💬</span> Kirim via WhatsApp
                </button>
                <p className="text-center text-xs text-gray-400">
                  Dengan mengirim form, Anda akan diarahkan ke WhatsApp kami untuk konfirmasi.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* ═══ CONTACT FOOTER ═══ */}
      <div className="bg-gray-950 text-white py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {[
              { icon: '📞', title: 'WhatsApp', sub: '+62 812 3456 7890' },
              { icon: '📍', title: 'Basecamp', sub: 'Coleb Canyoning, Indonesia' },
              { icon: '🕐', title: 'Jam Operasional', sub: 'Setiap Hari 06.00–17.00 WIB' },
            ].map((c) => (
              <div key={c.title}>
                <div className="w-14 h-14 bg-emerald-600/20 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4">
                  {c.icon}
                </div>
                <div className="font-black text-white text-base">{c.title}</div>
                <div className="text-gray-400 text-sm mt-1">{c.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
