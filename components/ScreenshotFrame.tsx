'use client';

import { useState } from 'react';
import { ImagePlus, Lock } from 'lucide-react';

interface ScreenshotFrameProps {
  src: string;
  alt: string;
  urlLabel: string;
  deviceType?: 'desktop' | 'mobile';
}

export default function ScreenshotFrame({
  src,
  alt,
  urlLabel,
  deviceType = 'desktop',
}: ScreenshotFrameProps) {
  const [hasError, setHasError] = useState(false);

  const isMobile = deviceType === 'mobile';

  return (
    <div
      className={`mx-auto w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xl shadow-slate-900/10 transition-transform duration-500 hover:-translate-y-1 ${
        isMobile ? 'max-w-[340px]' : 'max-w-full'
      }`}
    >
      {/* Top Bar Bingkai Browser / Ponsel */}
      <div className="flex items-center justify-between border-b border-slate-200 bg-slate-100 px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </div>

        <div className="flex max-w-[70%] items-center gap-1.5 truncate rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-500">
          <Lock className="h-3 w-3 shrink-0 text-emerald-600" />
          <span className="truncate">{urlLabel}</span>
        </div>

        <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
          {isMobile ? 'Mobile' : 'Web'}
        </span>
      </div>

      {/* Area Gambar Screenshot */}
      <div className="relative bg-slate-50">
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            onError={() => setHasError(true)}
            className="h-auto w-full object-cover"
          />
        ) : (
          <div
            className={`flex flex-col items-center justify-center border-2 border-dashed border-slate-300 bg-slate-50/80 p-8 text-center ${
              isMobile ? 'min-h-[420px]' : 'min-h-[280px] sm:min-h-[340px]'
            }`}
          >
            <div className="mb-3 rounded-full bg-blue-100 p-3 text-blue-600">
              <ImagePlus className="h-6 w-6" />
            </div>
            <p className="text-sm font-semibold text-slate-700">{alt}</p>
            <p className="mt-1 text-xs text-slate-500">
              Simpan file screenshot ke:
            </p>
            <code className="mt-2 rounded bg-slate-200/80 px-2.5 py-1 font-mono text-xs text-slate-800">
              public{src}
            </code>
          </div>
        )}
      </div>
    </div>
  );
}