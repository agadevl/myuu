import './globals.css';
import { Inter } from 'next/font/google';
import { inject } from '@vercel/analytics';

inject();

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'My Portfolio',
  description: 'Created with Next.js and deployed on Vercel',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gradient-to-br from-slate-900 to-slate-800 text-white`}>
        {children}
      </body>
    </html>
  );
}
