import { CheckCircle2, Sparkles, CalendarClock, ArrowRight } from 'lucide-react';
import Reveal from './Reveal';
import { getWhatsAppLink } from '@/data/showcase-data';

const INCLUDED_FEATURES = [
  'Instalasi penuh aplikasi CBT dengan logo & identitas sekolah',
  'Seluruh modul siswa, anti-cheat berlapis, & auto-restore jawaban',
  'Dashboard pengawas real-time & manajemen bank soal guru',
  'Pelatihan penggunaan untuk operator sekolah & guru',
  'Pendampingan teknis saat pelaksanaan ujian perdana',
];

export default function PricingSection() {
  return (
    <section id="harga" className="scroll-mt-20 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal direction="up">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              Transparansi Investasi
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-4xl">
              Sekali Pasang, Tanpa Beban Sewa Bulanan
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              Sekolah tidak perlu membayar biaya server pada bulan-bulan aktif belajar di luar jadwal ujian.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Kartu Paket Utama */}
          <div className="lg:col-span-7">
            <Reveal direction="right" className="h-full">
              <div className="flex h-full flex-col justify-between rounded-3xl border-2 border-blue-600 bg-white p-7 shadow-xl shadow-blue-900/5 sm:p-9">
                <div>
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
                    <Sparkles className="h-3.5 w-3.5" />
                    Paket Lengkap Siap Pakai
                  </div>

                  <div className="mt-5 flex items-baseline gap-2">
                    <span className="text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">
                      Rp 9.600.000
                    </span>
                    <span className="text-sm font-medium text-slate-500">
                      / sekali bayar
                    </span>
                  </div>

                  <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-sm font-semibold text-emerald-800">
                    Bonus Tahun Pertama: GRATIS Database Cloud &amp; Domain Resmi Sekolah selama 12 bulan penuh.
                  </div>

                  <ul className="mt-6 space-y-3">
                    {INCLUDED_FEATURES.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={getWhatsAppLink(
                    'Halo, kami tertarik dengan penawaran Paket Sistem Ujian Web (CBT) Rp 9,6 Juta untuk sekolah kami.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-4 text-sm font-bold text-white shadow-md transition-all hover:bg-blue-700"
                >
                  Konsultasi &amp; Jadwalkan Demo
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </Reveal>
          </div>

          {/* Kartu Operasional Periode Ujian */}
          <div className="lg:col-span-5">
            <Reveal direction="left" delay={120} className="h-full">
              <div className="flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-slate-50 p-7 sm:p-9">
                <div>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 text-white">
                    <CalendarClock className="h-5 w-5" />
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-slate-900">
                    Biaya Database Periode Ujian
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Berlaku setelah masa gratis 1 tahun berakhir atau saat sekolah menjadwalkan periode pelaksanaan ujian.
                  </p>

                  <div className="mt-6 border-y border-slate-200 py-5">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-3xl font-extrabold text-slate-900">
                        Rp 499.000
                      </span>
                      <span className="text-xs font-semibold text-slate-500">
                        / periode ujian
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-500">
                      Contoh: 1 periode PTS, PAS, PAT, atau Ujian Sekolah
                    </p>
                  </div>

                  <div className="mt-5 space-y-2.5 text-sm text-slate-700">
                    <p>• Bayar hanya saat periode ujian digunakan</p>
                    <p>• Optimasi performa database untuk trafik serentak</p>
                    <p>• Pencadangan (backup) aman seluruh hasil nilai siswa</p>
                  </div>
                </div>

                <div className="mt-6 rounded-xl bg-white p-3.5 text-xs leading-relaxed text-slate-600 shadow-sm">
                  <strong>Hemat Anggaran:</strong> Ketika tidak ada jadwal ujian berlangsung, sekolah tidak dikenakan biaya operasional database sama sekali.
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}