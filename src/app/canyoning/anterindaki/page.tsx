"use client";

import { useState } from 'react';
import Link from 'next/link';
import { CheckCircle, Clock } from 'lucide-react';

const packages = [
  {
    name: 'Explorer',
    price: 'Rp 375.000',
    duration: '5 Jam',
    popular: false,
    difficulty: 'Pemula',
    features: [
      'Helm & harness standar',
      'Guide bersertifikat',
      'Snack & minuman',
      'Foto digital',
    ],
  },
  {
    name: 'Wilderness',
    price: 'Rp 600.000',
    duration: '8 Jam',
    popular: true,
    difficulty: 'Menengah',
    features: [
      'Semua fasilitas Explorer',
      'Makan siang organik',
      'Transport antar-jemput',
      'Video dokumentasi 4K',
      'Sertifikat resmi',
    ],
  },
  {
    name: 'Expedition',
    price: 'Rp 950.000',
    duration: 'Full Day',
    popular: false,
    difficulty: 'Advanced',
    features: [
      'Semua fasilitas Wilderness',
      'Trek ke lokasi remote',
      'Asuransi & emergency kit',
      'Baju teknis (pinjam)',
      'Album foto eksklusif',
      'Briefing teknikal lengkap',
    ],
  },
];

export default function AnterindakiPage() {
  const [selectedPkg, setSelectedPkg] = useState('Wilderness');
  const [form, setForm] = useState({ name: '', email: '', phone: '', date: '', pax: '2', level: 'Pemula', notes: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const pkg = packages.find((p) => p.name === selectedPkg);
    const msg = encodeURIComponent(
      `Halo Anterindaki Canyoning! 🌿\n\nSaya ingin booking:\n\n📌 Paket: ${selectedPkg} (${pkg?.price})\n👤 Nama: ${form.name}\n📅 Tanggal: ${form.date}\n👥 Jumlah: ${form.pax} orang\n🎯 Level: ${form.level}\n📱 No. HP: ${form.phone}\n📧 Email: ${form.email || '-'}\n📝 Catatan: ${form.notes || '-'}`
    );
    window.open(`https://wa.me/6281234567890?text=${msg}`, '_blank');
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white">

      {/* ═══ HERO ═══ */}
      <div className="relative h-screen flex items-end overflow-hidden bg-slate-950">
        <img
          src="https://images.unsplash.com/photo-1551524164-6cf2ac531803?auto=format&fit=crop&w=1920&q=80"
          alt="Anterindaki Canyoning"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/60 to-slate-900/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 to-transparent" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 pb-20">
          <div className="max-w-2xl">
            <nav className="flex items-center gap-2 text-xs text-white/40 mb-6 font-medium">
              <Link href="/" className="hover:text-white/70 transition">Home</Link>
              <span>/</span>
              <span>Canyoning</span>
              <span>/</span>
              <span className="text-cyan-400 font-bold">Anterindaki</span>
            </nav>
            <span className="inline-flex items-center gap-1.5 bg-cyan-600 text-white text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-full mb-5">
              🌿 Expert Wilderness Canyoning
            </span>
            <h1 className="text-6xl md:text-8xl font-black text-white leading-none mb-4 tracking-tight">
              Anterin-<br />
              <span className="text-cyan-400">daki</span>
            </h1>
            <p className="text-lg text-gray-300 mb-8 max-w-lg leading-relaxed">
              Selami keindahan tersembunyi alam liar — canyon terdalam, air terjun terindah, bersama panduan ahli Anterindaki.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#booking" className="px-8 py-3.5 bg-cyan-600 hover:bg-cyan-500 text-white font-black rounded-full transition-all text-sm shadow-2xl hover:-translate-y-0.5">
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
      <div className="bg-slate-800 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-700">
            {[
              { icon: '⭐', val: '4.8 / 5', sub: 'Rating Peserta' },
              { icon: '🧗', val: '1.500+', sub: 'Petualang Sukses' },
              { icon: '🌿', val: 'Alam Liar', sub: 'Lokasi Eksklusif' },
              { icon: '🏅', val: '10 Tahun', sub: 'Memandu Canyon' },
            ].map((s) => (
              <div key={s.sub} className="flex items-center gap-4 py-6 px-6">
                <span className="text-3xl">{s.icon}</span>
                <div>
                  <div className="text-xl font-black">{s.val}</div>
                  <div className="text-slate-400 text-xs">{s.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ═══ ABOUT ═══ */}
      <div className="py-24 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="grid grid-cols-2 gap-4 order-2 lg:order-1">
            <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=500&q=80" alt="" className="rounded-2xl w-full h-52 object-cover shadow-xl mt-8" />
            <img src="https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?auto=format&fit=crop&w=500&q=80" alt="" className="rounded-2xl w-full h-52 object-cover shadow-xl" />
            <img src="https://images.unsplash.com/photo-1551524164-6cf2ac531803?auto=format&fit=crop&w=500&q=80" alt="" className="rounded-2xl w-full h-52 object-cover shadow-xl" />
            <img src="https://images.unsplash.com/photo-1520209759809-a9bcb6cb3241?auto=format&fit=crop&w=500&q=80" alt="" className="rounded-2xl w-full h-52 object-cover shadow-xl -mt-8" />
          </div>
          <div className="order-1 lg:order-2">
            <p className="text-cyan-600 font-black text-xs uppercase tracking-widest mb-3">Tentang Anterindaki</p>
            <h2 className="text-5xl font-black text-gray-900 leading-tight mb-6">
              Where the<br />Wild Begins —<br />
              <span className="text-cyan-500">Anterindaki</span>
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-8">
              Anterindaki mengkhususkan diri pada canyoning di lokasi-lokasi liar dan terpencil yang jarang dijamah. Setiap ekspedisi dirancang untuk petualang yang ingin lebih dari sekadar wisata biasa — ini adalah perjalanan ke jantung alam.
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                'Lokasi eksklusif & terpencil',
                'Teknik SRT & rigging profesional',
                'Briefing lengkap untuk semua level',
                'Peralatan teknis terkini',
                'Emergency rescue protokol',
                'Dokumentasi sinematik',
              ].map((f) => (
                <div key={f} className="flex items-center gap-2.5 text-gray-700 text-sm">
                  <CheckCircle className="h-4 w-4 text-cyan-500 flex-shrink-0" />
                  <span>{f}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ═══ PACKAGES ═══ */}
      <div id="packages" className="py-20 bg-slate-50">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-cyan-600 font-black text-xs uppercase tracking-widest mb-2">Paket Anterindaki</p>
            <h2 className="text-4xl font-black text-gray-900">Pilih Level Petualangan Anda</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {packages.map((pkg) => (
              <div
                key={pkg.name}
                onClick={() => setSelectedPkg(pkg.name)}
                className={`relative bg-white rounded-3xl p-7 cursor-pointer transition-all duration-200 hover:-translate-y-1 ${
                  selectedPkg === pkg.name
                    ? 'ring-2 ring-cyan-500 shadow-2xl shadow-cyan-100'
                    : 'shadow-lg border border-gray-100 hover:shadow-xl'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-slate-800 text-white text-xs font-black uppercase tracking-wider px-5 py-1.5 rounded-full shadow-lg">
                      🌟 Terpopuler
                    </span>
                  </div>
                )}
                <div className="mb-4 pt-2">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-lg font-black text-gray-900">{pkg.name}</h3>
                    <span className="text-xs font-bold bg-cyan-50 text-cyan-700 px-2.5 py-1 rounded-full">{pkg.difficulty}</span>
                  </div>
                  <div className="text-3xl font-black text-cyan-600 leading-tight">{pkg.price}</div>
                  <div className="flex items-center gap-1.5 text-gray-400 text-xs mt-1.5">
                    <Clock className="h-3 w-3" />
                    <span>{pkg.duration}</span>
                  </div>
                </div>
                <ul className="space-y-2.5 mb-7">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-gray-600">
                      <CheckCircle className="h-4 w-4 text-cyan-500 mt-0.5 flex-shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <button
                  className={`w-full py-3 rounded-2xl text-sm font-black transition-all ${
                    selectedPkg === pkg.name
                      ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-500/25'
                      : 'bg-slate-50 text-slate-700 hover:bg-cyan-50 hover:text-cyan-700'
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
            <p className="text-cyan-600 font-black text-xs uppercase tracking-widest mb-2">Reservasi</p>
            <h2 className="text-4xl font-black text-gray-900">Booking Anterindaki</h2>
            <p className="text-gray-400 mt-2 text-sm">Respons cepat dalam 1×24 jam</p>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
            <div className="bg-slate-800 px-8 py-5 flex items-center justify-between">
              <div>
                <p className="text-slate-300 text-xs font-bold uppercase tracking-widest">Paket Dipilih</p>
                <p className="text-white font-black text-xl leading-tight mt-0.5">{selectedPkg}</p>
                <p className="text-cyan-400 text-sm">Anterindaki Canyoning</p>
              </div>
              <a href="#packages" className="text-xs font-bold text-slate-300 hover:text-white border border-slate-600 hover:border-slate-400 px-3 py-1.5 rounded-full transition">
                Ganti Paket
              </a>
            </div>

            {submitted ? (
              <div className="p-12 text-center">
                <div className="text-6xl mb-4">🎉</div>
                <h3 className="text-2xl font-black text-gray-900 mb-2">Pesanan Terkirim!</h3>
                <p className="text-gray-500 mb-6">Tim Anterindaki akan segera menghubungi Anda via WhatsApp.</p>
                <button onClick={() => setSubmitted(false)} className="text-cyan-600 font-bold text-sm hover:underline">Kirim lagi</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-8 space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-black text-gray-500 uppercase tracking-wider mb-2">Nama Lengkap *</label>
                    <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full border-2 border-gray-100 focus:border-cyan-500 rounded-xl px-4 py-3 text-sm outline-none transition placeholder:text-gray-300"
                      placeholder="Nama Anda" />
                  </div>
                  <div>
                    <label className="block text-xs font-black text-gray-500 uppercase tracking-wider mb-2">No. WhatsApp *</label>
                    <input type="tel" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full border-2 border-gray-100 focus:border-cyan-500 rounded-xl px-4 py-3 text-sm outline-none transition placeholder:text-gray-300"
                      placeholder="+62 8XX XXXX XXXX" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-black text-gray-500 uppercase tracking-wider mb-2">Email</label>
                  <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full border-2 border-gray-100 focus:border-cyan-500 rounded-xl px-4 py-3 text-sm outline-none transition placeholder:text-gray-300"
                    placeholder="email@contoh.com" />
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-black text-gray-500 uppercase tracking-wider mb-2">Tanggal *</label>
                    <input type="date" required value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="w-full border-2 border-gray-100 focus:border-cyan-500 rounded-xl px-4 py-3 text-sm outline-none transition" />
                  </div>
                  <div>
                    <label className="block text-xs font-black text-gray-500 uppercase tracking-wider mb-2">Jumlah Peserta *</label>
                    <select value={form.pax} onChange={(e) => setForm({ ...form, pax: e.target.value })}
                      className="w-full border-2 border-gray-100 focus:border-cyan-500 rounded-xl px-4 py-3 text-sm outline-none transition bg-white">
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                        <option key={n} value={n}>{n} Orang</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-black text-gray-500 uppercase tracking-wider mb-2">Level Kemampuan</label>
                  <select value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value })}
                    className="w-full border-2 border-gray-100 focus:border-cyan-500 rounded-xl px-4 py-3 text-sm outline-none transition bg-white">
                    <option>Pemula (Baru pertama kali)</option>
                    <option>Menengah (Pernah canyoning)</option>
                    <option>Advance (Berpengalaman)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-black text-gray-500 uppercase tracking-wider mb-2">Catatan Khusus</label>
                  <textarea rows={3} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    className="w-full border-2 border-gray-100 focus:border-cyan-500 rounded-xl px-4 py-3 text-sm outline-none transition resize-none placeholder:text-gray-300"
                    placeholder="Kondisi fisik, permintaan khusus, dll..." />
                </div>
                <button type="submit"
                  className="w-full bg-slate-800 hover:bg-slate-900 active:scale-[0.98] text-white font-black py-4 rounded-2xl text-base transition-all shadow-xl flex items-center justify-center gap-2">
                  <span>💬</span> Kirim via WhatsApp
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* ═══ CONTACT ═══ */}
      <div className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {[
              { icon: '📞', title: 'WhatsApp', sub: '+62 812 3456 7890' },
              { icon: '📍', title: 'Basecamp', sub: 'Anterindaki HQ, Indonesia' },
              { icon: '🕐', title: 'Jam Operasional', sub: 'Setiap Hari 06.00–18.00 WIB' },
            ].map((c) => (
              <div key={c.title}>
                <div className="w-14 h-14 bg-cyan-600/20 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4">{c.icon}</div>
                <div className="font-black text-white text-base">{c.title}</div>
                <div className="text-slate-400 text-sm mt-1">{c.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
