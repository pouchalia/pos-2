import type { Metadata, Viewport } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Restaurant Manager POS 2', description: 'منصة إدارة المطاعم', manifest: '/manifest.webmanifest', applicationName: 'Restaurant Manager POS 2' };
export const viewport: Viewport = { themeColor: '#101827', width: 'device-width', initialScale: 1 };
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="ar" dir="rtl"><body>{children}</body></html>;
}
