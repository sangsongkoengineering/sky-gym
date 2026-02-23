"use client";

import Link from 'next/link';
import { Menu, X, ChevronDown, Mountain } from 'lucide-react';
import { useState } from 'react';

const services = [
  {
    category: 'Canyoning',
    emoji: '🏔️',
    agents: [
      { name: 'Coleb Canyoning', href: '/canyoning/coleb', desc: 'Canyon & Waterfall Adventure' },
      { name: 'Anterindaki', href: '/canyoning/anterindaki', desc: 'Expert Wilderness Canyoning' },
    ],
  },
  {
    category: 'Rafting',
    emoji: '🌊',
    agents: [
      { name: 'Obech Avontur', href: '/rafting/obech-avontur', desc: 'Whitewater Rafting Pro' },
    ],
  },
  {
    category: 'Villa',
    emoji: '🏡',
    agents: [
      { name: 'Istana Mandala Kerti', href: '/villa/istana-mandala-kerti', desc: 'Luxury Private Villa' },
    ],
  },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <nav className="bg-white/95 backdrop-blur-md shadow-sm fixed w-full z-50 top-0 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">

          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="bg-emerald-600 text-white rounded-lg p-1.5">
                <Mountain className="h-5 w-5" />
              </div>
              <div>
                <div className="font-extrabold text-sm text-gray-900 leading-tight">Sky Gym</div>
                <div className="text-xs text-emerald-600 font-bold tracking-widest leading-tight">ADVENTURE & LUXURY</div>
              </div>
            </Link>
          </div>

          {/* Desktop menu */}
          <div className="hidden lg:flex items-center space-x-1">
            <Link href="/" className="text-gray-600 hover:text-gray-900 hover:bg-gray-50 px-3 py-2 rounded-lg text-sm font-medium transition-colors">
              Home
            </Link>

            {services.map((svc) => (
              <div
                key={svc.category}
                className="relative"
                onMouseEnter={() => setOpenDropdown(svc.category)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  openDropdown === svc.category ? 'text-emerald-700 bg-emerald-50' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}>
                  <span>{svc.emoji}</span>
                  <span>{svc.category}</span>
                  <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${openDropdown === svc.category ? 'rotate-180' : ''}`} />
                </button>
                {openDropdown === svc.category && (
                  <div className="absolute top-full left-0 w-60 bg-white rounded-2xl shadow-2xl border border-gray-100 py-2 mt-0.5 z-50">
                    {svc.agents.map((agent) => (
                      <Link
                        key={agent.href}
                        href={agent.href}
                        className="block px-4 py-3 hover:bg-gray-50 transition-colors group"
                      >
                        <div className="text-sm font-bold text-gray-900 group-hover:text-emerald-600">{agent.name}</div>
                        <div className="text-xs text-gray-400 mt-0.5">{agent.desc}</div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <Link href="/media" className="text-gray-600 hover:text-gray-900 hover:bg-gray-50 px-3 py-2 rounded-lg text-sm font-medium transition-colors">
              Media Promosi
            </Link>

            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2 rounded-full text-sm font-bold transition-colors shadow-sm flex items-center gap-1.5"
            >
              <span>💬</span> Hubungi Kami
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white shadow-xl">
          <div className="px-4 pt-2 pb-4 space-y-1">
            <Link href="/" onClick={() => setIsOpen(false)} className="block px-3 py-2.5 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50">
              Home
            </Link>
            {services.map((svc) => (
              <div key={svc.category}>
                <div className="px-3 pt-3 pb-1 text-xs font-black text-gray-400 uppercase tracking-widest">
                  {svc.emoji} {svc.category}
                </div>
                {svc.agents.map((agent) => (
                  <Link
                    key={agent.href}
                    href={agent.href}
                    onClick={() => setIsOpen(false)}
                    className="block px-5 py-2.5 rounded-xl text-sm font-medium text-gray-700 hover:bg-emerald-50 hover:text-emerald-700"
                  >
                    {agent.name}
                  </Link>
                ))}
              </div>
            ))}
            <Link href="/media" onClick={() => setIsOpen(false)} className="block px-3 py-2.5 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50">
              Media Promosi
            </Link>
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-bold text-emerald-600 hover:bg-emerald-50"
            >
              💬 Hubungi via WhatsApp
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
