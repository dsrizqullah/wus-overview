import { Check } from 'lucide-react';
import Reveal from './Reveal';
import ScreenshotFrame from './ScreenshotFrame';
import { SHOWCASE_FEATURES } from '@/data/showcase-data';

export default function FeatureShowcase() {
  return (
    <section id="fitur" className="scroll-mt-20 bg-slate-50/70 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal direction="up">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              Eksplorasi Fitur Lengkap
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-4xl">
              Dirancang Sesuai Alur Nyata Pelaksanaan Ujian di Sekolah
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              Mulai dari verifikasi masuk siswa, pengawasan ruang ujian, hingga rekap nilai akhir guru berjalan dalam satu ekosistem terpadu.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 space-y-24 sm:mt-24 sm:space-y-32">
          {SHOWCASE_FEATURES.map((feature, index) => {
            const isReversed = index % 2 === 1;

            return (
              <div
                key={feature.id}
                className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
              >
                {/* Penjelasan Fitur */}
                <div
                  className={`lg:col-span-5 ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <Reveal direction={isReversed ? 'left' : 'right'}>
                    <span className="inline-block rounded-lg bg-blue-100 px-3 py-1 text-xs font-bold text-blue-700">
                      {feature.badge}
                    </span>
                    <h3 className="mt-4 text-2xl font-bold leading-snug text-slate-900 sm:text-3xl">
                      {feature.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {feature.description}
                    </p>

                    <ul className="mt-6 space-y-3">
                      {feature.highlights.map((item, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-sm text-slate-700"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                            <Check className="h-3.5 w-3.5" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                </div>

                {/* Visual Screenshot */}
                <div
                  className={`lg:col-span-7 ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <Reveal direction="zoom" delay={120}>
                    <ScreenshotFrame
                      src={feature.screenshotSrc}
                      alt={feature.screenshotAlt}
                      urlLabel={feature.urlLabel}
                      deviceType={feature.deviceType}
                    />
                  </Reveal>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}