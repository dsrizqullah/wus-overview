import { ShieldAlert } from 'lucide-react';
import Reveal from './Reveal';
import { SECURITY_STEPS } from '@/data/showcase-data';

export default function SecuritySection() {
  return (
    <section
      id="keamanan"
      className="scroll-mt-20 bg-slate-950 py-20 text-white sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal direction="up">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-3.5 py-1.5 text-xs font-semibold text-rose-300">
              <ShieldAlert className="h-4 w-4" />
              Alur Kerja Proteksi Ujian
            </div>
            <h2 className="text-2xl font-extrabold sm:text-4xl">
              Bagaimana Sistem Menutup Celah Kecurangan Siswa?
            </h2>
            <p className="mt-3 text-sm text-slate-400 sm:text-base">
              Dirancang dari evaluasi lapangan untuk mencegah siswa membuka browser lain maupun mengakali kunci pengawas.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SECURITY_STEPS.map((item, idx) => (
            <Reveal key={item.step} direction="up" delay={idx * 100}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/90 p-6 transition-colors hover:border-blue-500/50">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-2xl font-black text-blue-500">
                      {item.step}
                    </span>
                    <span className="rounded bg-slate-800 px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider text-slate-300">
                      {item.statusTag}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {item.detail}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}