import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'WUS — Website Ujian Sekolah | Sistem CBT Anti-Kecurangan',
  description:
    'Platform Ujian Berbasis Web (CBT) modern, anti-kecurangan, dan tanpa biaya bulanan untuk sekolah. Dikembangkan oleh kaanara.web.id.',
  icons: {
    icon: '/logo-wus.png',
    shortcut: '/logo-wus.png',
    apple: '/logo-wus.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={inter.className}>{children}</body>
    </html>
  );
}