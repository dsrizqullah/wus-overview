'use client';

import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { BRAND_CONFIG, getWhatsAppLink } from '@/data/showcase-data';

const NAV_LINKS = [
  { label: 'Fitur Utama', href: '#fitur' },
  { label: 'Sistem Anti-Cheat', href: '#keamanan' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a href="#" className="flex items-center gap-3">
          <img
            src={BRAND_CONFIG.logoSrc}
            alt={`Logo ${BRAND_CONFIG.brandName}`}
            className="h-10 w-10 rounded-lg object-contain mix-blend-multiply"
          />
          <div>
            <span className="block text-base font-extrabold tracking-tight text-slate-900">
              {BRAND_CONFIG.brandName}
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-wider text-blue-600">
              {BRAND_CONFIG.subtitle}
            </span>
          </div>
        </a>

        {/* Menu Desktop */}
        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-blue-600"
            >
              {item.label}
            </a>
          ))}
          <a
            href={getWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blue-700 hover:shadow"
          >
            Jadwalkan Demo
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </nav>

        {/* Tombol Menu Mobile */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Buka menu navigasi"
          className="rounded-lg border border-slate-200 p-2 text-slate-700 md:hidden"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Dropdown Menu Mobile */}
      {isOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                {item.label}
              </a>
            ))}
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white"
            >
              Jadwalkan Live Demo
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}