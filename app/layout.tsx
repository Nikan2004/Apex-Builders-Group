import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
});

export const metadata: Metadata = {
  title: 'Apex Builders Group - San Diego Custom Homes & Remodeling',
  description: 'Apex Builders Group delivers high-quality custom homes, remodels, and residential construction in San Diego.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} scroll-smooth`}>
      <body className="font-sans antialiased text-[#1F2933] bg-white suppressHydrationWarning">
        {children}
      </body>
    </html>
  );
}
