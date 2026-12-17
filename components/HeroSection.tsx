import { CheckCircle2, Play, ShieldAlert, Smartphone } from 'lucide-react';
import Reveal from './Reveal';
import ScreenshotFrame from './ScreenshotFrame';
import { HERO_PREVIEW, getWhatsAppLink } from '@/data/showcase-data';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/70 via-white to-white pt-12 pb-20 sm:pt-20 sm:pb-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Kolom Teks Kiri */}
          <div className="lg:col-span-6">
            <Reveal direction="up">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-xs font-semibold text-blue-700">
                <ShieldAlert className="h-3.5 w-3.5" />
                Dilengkapi Smart Anti-Cheat & Auto-Restore
              </div>
            </Reveal>

            <Reveal direction="up" delay={100}>
              <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl">
                Ujian Sekolah Lebih{' '}
                <span className="text-blue-600">Jujur, Stabil & Tanpa Ribet</span>
              </h1>
            </Reveal>

            <Reveal direction="up" delay={200}>
              <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
                Platform Ujian Berbasis Web (CBT) siap pakai untuk PTS, PAS, PAT, hingga Ujian Sekolah. Siswa langsung mengerjakan lewat browser HP atau laptop tanpa instalasi, sementara pengawas memantau ruang ujian secara real-time.
              </p>
            </Reveal>

            <Reveal direction="up" delay={300}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/25 transition-all hover:bg-blue-700"
                >
                  <Play className="h-4 w-4 fill-current" />
                  Minta Live Demo Sekolah
                </a>
                <a
                  href="#fitur"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-slate-700 transition-colors hover:bg-slate-50"
                >
                  Lihat Tampilan Fitur
                </a>
              </div>
            </Reveal>

            <Reveal direction="up" delay={400}>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-600 sm:text-sm">
                <span className="flex items-center gap-1.5">
                  <Smartphone className="h-4 w-4 text-blue-600" />
                  Tanpa Instal APK
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  Koreksi Nilai Otomatis
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  Tanpa Biaya Bulanan
                </span>
              </div>
            </Reveal>
          </div>

          {/* Kolom Preview Kanan */}
          <div className="lg:col-span-6">
            <Reveal direction="zoom" delay={150}>
              <ScreenshotFrame
                src={HERO_PREVIEW.src}
                alt={HERO_PREVIEW.alt}
                urlLabel={HERO_PREVIEW.urlLabel}
                deviceType="desktop"
              />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}