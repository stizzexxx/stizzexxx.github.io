import type { Metadata } from 'next';
import { Bebas_Neue, Oswald, Inter, Space_Mono } from 'next/font/google';
import './globals.css';
const bebas = Bebas_Neue({ subsets: ['latin', 'latin-ext'], weight: '400', variable: '--f-bebas' });
const oswald = Oswald({ subsets: ['latin', 'cyrillic'], variable: '--f-oswald' });
const inter = Inter({ subsets: ['latin', 'cyrillic'], variable: '--f-inter' });
const mono = Space_Mono({ subsets: ['latin', 'latin-ext'], weight: ['400', '700'], variable: '--f-mono' });
export const metadata: Metadata = { title: 'КУЗОВ ПРО — кузовной ремонт и покраска в Пензе', description: 'Кузовной ремонт, покраска и восстановление автомобилей в Пензе. Ул. Захарова, 18.' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="ru" className={`${bebas.variable} ${oswald.variable} ${inter.variable} ${mono.variable}`}><body className="font-sans">{children}</body></html>;
}
