'use client';

import { useEffect, useRef, useState, ReactNode } from 'react';
import { RevealDirection } from '@/types/showcase';

interface RevealProps {
  children: ReactNode;
  direction?: RevealDirection;
  delay?: number;
  className?: string;
}

const HIDDEN_TRANSFORMS: Record<RevealDirection, string> = {
  up: 'opacity-0 translate-y-10',
  down: 'opacity-0 -translate-y-10',
  left: 'opacity-0 translate-x-10',
  right: 'opacity-0 -translate-x-10',
  zoom: 'opacity-0 scale-95',
};

export default function Reveal({
  children,
  direction = 'up',
  delay = 0,
  className = '',
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Animasi masuk saat masuk viewport, animasi keluar saat meninggalkan viewport
        setIsVisible(entry.isIntersecting);
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out will-change-transform ${
        isVisible
          ? 'opacity-100 translate-x-0 translate-y-0 scale-100'
          : HIDDEN_TRANSFORMS[direction]
      } ${className}`}
    >
      {children}
    </div>
  );
}