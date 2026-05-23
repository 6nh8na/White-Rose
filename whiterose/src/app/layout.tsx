import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'White Rose Studio — Creative Design & Editing',
    template: '%s | White Rose Studio',
  },
  description:
    'White Rose Studio — استوديو مونتاج وتصميم إبداعي متخصص في تحويل الأفكار إلى أعمال بصرية جذابة.',
  keywords: ['white rose', 'video editing', 'graphic design', 'مونتاج', 'تصميم', 'ستوديو'],
  authors: [{ name: 'White Rose Studio' }],
  openGraph: {
    title: 'White Rose Studio',
    description: 'Creative Design & Editing Studio',
    type: 'website',
    locale: 'ar_SA',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'White Rose Studio',
    description: 'Creative Design & Editing Studio',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
