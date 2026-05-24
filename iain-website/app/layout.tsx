import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Iain S. Forrest, MD–PhD',
  description:
    'Physician-scientist developing interpretable machine learning and probabilistic precision medicine using EHR and genomic data.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
