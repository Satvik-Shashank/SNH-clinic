import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Toaster } from 'sonner';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { AnnouncementBanner } from '@/components/layout/announcement-banner';
import './globals.css';

const inter = Inter({
  variable: '--font-sans',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Sireesha Nursing Home | Multi-Specialty Healthcare in Hyderabad',
  description:
    'Sireesha Nursing Home is a trusted multi-specialty healthcare facility in Chanda Nagar, Hyderabad. Specializing in gynecology, obstetrics, infertility treatment, general surgery, radiology, and more with 20+ years of compassionate care.',
  keywords: [
    'Sireesha Nursing Home',
    'Hyderabad hospital',
    'Chanda Nagar clinic',
    'gynecologist Hyderabad',
    'obstetrics',
    'infertility treatment',
    'multi-specialty hospital',
  ],
  openGraph: {
    title: 'Sireesha Nursing Home | Multi-Specialty Healthcare in Hyderabad',
    description:
      'Your family\'s trusted healthcare partner in Hyderabad for over 20 years. Specializing in women\'s health, obstetrics, and multi-specialty care.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'Sireesha Nursing Home',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <AnnouncementBanner />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <Toaster
          position="top-right"
          richColors
          closeButton
          toastOptions={{
            className: 'font-sans',
          }}
        />
      </body>
    </html>
  );
}
