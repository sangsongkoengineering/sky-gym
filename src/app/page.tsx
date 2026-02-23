import Link from 'next/link';

export default function Home() {
  return (
    <div className="bg-white">

      {/* ═══ HERO ═══ */}
      <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-950">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?auto=format&fit=crop&w=1920&q=80"
            alt="Sky Gym Adventure"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-gray-950/30 via-gray-950/50 to-gray-950/90" />
        </div>
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto py-24">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 text-white/80 text-xs font-bold uppercase tracking-widest mb-6">
            <span className="bg-emerald-500 rounded-full w-2 h-2 animate-pulse"></span>
            Sky Gym · Adventure &amp; Luxury Trip Agent
          </div>
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black text-white leading-none mb-6 tracking-tight">
            Petualangan<br />
            <span className="text-emerald-400">Tak Terlupakan</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto mb-12 leading-relaxed">
            Dari tebing canyoning yang menantang, derasnya arus rafting, hingga kemewahan villa privat — semua tersedia di satu tempat.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#services"
              className="px-10 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-black rounded-2xl text-base transition-all shadow-2xl shadow-emerald-900/50 hover:-translate-y-0.5"
            >
              Jelajahi Layanan
            </a>
            <Link
              href="/media"
              className="px-10 py-4 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-bold rounded-2xl text-base border border-white/25 transition-all"
            >
              Lihat Promosi
            </Link>
          </div>
        </div>
        {/* scroll cue */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-40">
          <div className="w-px h-10 bg-white rounded-full animate-pulse"></div>
          <span className="text-white text-xs tracking-widest">SCROLL</span>
        </div>
      </div>

      {/* ═══ STATS ═══ */}
      <div className="bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto px-6 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {[
              { num: '5.000+', label: 'Peserta Puas', icon: '😊' },
              { num: '10+', label: 'Tahun Pengalaman', icon: '🏅' },
              { num: '3', label: 'Kategori Layanan', icon: '✨' },
              { num: '4.9★', label: 'Rating Kepuasan', icon: '⭐' },
            ].map((s) => (
              <div key={s.label} className="py-4">
                <div className="text-2xl mb-1">{s.icon}</div>
                <div className="text-3xl font-black text-emerald-400 leading-tight">{s.num}</div>
                <div className="text-gray-400 text-sm mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ═══ SERVICES ═══ */}
      <div id="services" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-emerald-600 font-black text-xs uppercase tracking-widest mb-3">Layanan Pilihan</p>
            <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-4">Pilih Petualangan Anda</h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              Tiga kategori eksklusif untuk pengalaman yang benar-benar luar biasa
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* Canyoning */}
            <div className="group relative overflow-hidden rounded-3xl shadow-xl h-[480px]">
              <img
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80"
                alt="Canyoning"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/95 via-emerald-900/50 to-transparent" />
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="text-5xl mb-3">🏔️</div>
                <div className="inline-block bg-emerald-500/30 border border-emerald-400/50 text-emerald-300 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3 w-fit">
                  Canyoning
                </div>
                <h3 className="text-2xl font-black text-white mb-2">Canyon & Waterfall<br />Adventure</h3>
                <p className="text-emerald-200/80 text-sm mb-5">
                  Taklukkan tebing dan air terjun bersama 2 agen canyoning profesional kami.
                </p>
                <div className="space-y-2">
                  <Link href="/canyoning/coleb" className="flex items-center justify-between bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white rounded-xl px-4 py-3 transition border border-white/15 group/btn">
                    <span className="text-sm font-bold">Coleb Canyoning</span>
                    <span className="text-emerald-400 group-hover/btn:translate-x-0.5 transition-transform">→</span>
                  </Link>
                  <Link href="/canyoning/anterindaki" className="flex items-center justify-between bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white rounded-xl px-4 py-3 transition border border-white/15 group/btn">
                    <span className="text-sm font-bold">Anterindaki</span>
                    <span className="text-emerald-400 group-hover/btn:translate-x-0.5 transition-transform">→</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Rafting */}
            <div className="group relative overflow-hidden rounded-3xl shadow-xl h-[480px]">
              <img
                src="https://images.unsplash.com/photo-1530866495561-507c9faab2ed?auto=format&fit=crop&w=800&q=80"
                alt="Rafting"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950/95 via-blue-900/50 to-transparent" />
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="text-5xl mb-3">🌊</div>
                <div className="inline-block bg-blue-500/30 border border-blue-400/50 text-blue-300 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3 w-fit">
                  Rafting
                </div>
                <h3 className="text-2xl font-black text-white mb-2">Whitewater<br />Rafting Extreme</h3>
                <p className="text-blue-200/80 text-sm mb-5">
                  Arung jeram mendebarkan di sungai terbaik dengan guide berpengalaman.
                </p>
                <Link href="/rafting/obech-avontur" className="flex items-center justify-between bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white rounded-xl px-4 py-3 transition border border-white/15 group/btn">
                  <span className="text-sm font-bold">Obech Avontur</span>
                  <span className="text-blue-400 group-hover/btn:translate-x-0.5 transition-transform">→</span>
                </Link>
              </div>
            </div>

            {/* Villa */}
            <div className="group relative overflow-hidden rounded-3xl shadow-xl h-[480px]">
              <img
                src="https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=800&q=80"
                alt="Villa"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-amber-950/95 via-amber-900/50 to-transparent" />
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="text-5xl mb-3">🏡</div>
                <div className="inline-block bg-amber-500/30 border border-amber-400/50 text-amber-300 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3 w-fit">
                  Villa Mewah
                </div>
                <h3 className="text-2xl font-black text-white mb-2">Luxury Private<br />Villa Retreat</h3>
                <p className="text-amber-200/80 text-sm mb-5">
                  Nikmati kemewahan dan ketenangan di villa privat eksklusif kami.
                </p>
                <Link href="/villa/istana-mandala-kerti" className="flex items-center justify-between bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white rounded-xl px-4 py-3 transition border border-white/15 group/btn">
                  <span className="text-sm font-bold">Istana Mandala Kerti</span>
                  <span className="text-amber-400 group-hover/btn:translate-x-0.5 transition-transform">→</span>
                </Link>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* ═══ WHY US ═══ */}
      <div className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-emerald-600 font-black text-xs uppercase tracking-widest mb-3">Kenapa Kami?</p>
            <h2 className="text-4xl font-black text-gray-900">Standar Profesional,<br />Pengalaman Premium</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: '🛡️', title: 'Safety First', desc: '100% safety record. Semua aktivitas terstandarisasi internasional.' },
              { icon: '🏅', title: 'Guide Bersertifikat', desc: 'Tim pemandu profesional berlisensi dengan jam terbang tinggi.' },
              { icon: '📸', title: 'Dokumentasi Pro', desc: 'Setiap momen terabadikan dengan kamera & drone profesional.' },
              { icon: '💬', title: 'Layanan 24/7', desc: 'Tim kami siap membantu kapan saja via WhatsApp.' },
            ].map((f) => (
              <div key={f.title} className="text-center p-6 rounded-2xl hover:bg-gray-50 transition">
                <div className="text-4xl mb-4">{f.icon}</div>
                <h3 className="font-black text-gray-900 text-base mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ═══ CTA ═══ */}
      <div className="py-20 bg-emerald-700 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="https://images.unsplash.com/photo-1530866495561-507c9faab2ed?auto=format&fit=crop&w=1200&q=40" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <h2 className="text-4xl font-black text-white mb-4">Siap Berpetualang?</h2>
          <p className="text-emerald-100 text-lg mb-8">
            Hubungi kami sekarang dan dapatkan penawaran terbaik untuk petualangan impian Anda.
          </p>
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-10 py-4 bg-white text-emerald-700 font-black rounded-2xl text-base hover:bg-gray-50 transition-all shadow-2xl hover:-translate-y-0.5"
          >
            💬 Chat WhatsApp Sekarang
          </a>
        </div>
      </div>

    </div>
  );
}
