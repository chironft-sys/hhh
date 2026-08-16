import type { Metadata } from 'next';
import '../styles/globals.css';

export const metadata: Metadata = {
  title: 'متجر البوتات والاشتراكات',
  description: 'متجر متخصص في بيع بوتات وخدمات الاشتراك',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-900 to-black">
        {children}
      </body>
    </html>
  );
}
