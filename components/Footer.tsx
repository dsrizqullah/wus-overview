import { ArrowUpRight } from 'lucide-react';
import Reveal from './Reveal';
import { BRAND_CONFIG, getWhatsAppLink } from '@/data/showcase-data';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <Reveal direction="zoom">
          <div className="rounded-3xl bg-blue-600 px-6 py-12 text-center text-white shadow-xl shadow-blue-600/20 sm:px-12">
            <h2 className="text-2xl font-extrabold sm:text-3xl">
              Siap Menghadirkan Ujian Digital yang Lebih Tertib di Sekolah Anda?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-blue-100 sm:text-base">
              Hubungi kami untuk mencoba langsung simulasi ujian dari sisi siswa, layar penguncian anti-cheat, hingga dashboard pengawas.
            </p>
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-blue-700 shadow transition-transform hover:scale-105"
            >
              Hubungi via WhatsApp
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 text-xs text-slate-500 sm:flex-row">
          <div className="flex items-center gap-2.5 font-semibold text-slate-700">
            <img
              src={BRAND_CONFIG.logoSrc}
              alt={`Logo ${BRAND_CONFIG.brandName}`}
              className="h-7 w-7 object-contain mix-blend-multiply"
            />
            <span>
              {BRAND_CONFIG.brandName} — {BRAND_CONFIG.subtitle}
            </span>
          </div>
          <p>
            © 2026 {BRAND_CONFIG.brandName}. Dikembangkan oleh{' '}
<a
  href="https://kaanara.web.id"
  target="_blank"
  rel="noopener noreferrer"
  className="font-semibold text-blue-600 hover:underline"
>
  kaanara.web.id
</a>
          </p>
        </div>
      </div>
    </footer>
  );
}