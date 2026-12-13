import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = { title: 'EcoQuest — Turn Waste Into Wonder!', description: 'Small eco actions, big feel-good energy. Scan, learn, and make an impact with EcoQuest.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
