import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Myntra Bharat',
  description: 'A WhatsApp-first shopping flow for Tier 2/3 India shoppers',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
