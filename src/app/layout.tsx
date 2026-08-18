import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'My Book - Smart AI Book & Shelf Manager',
  description: 'Fullstack Book Management with AI Summary, ISBN Scanning & Senior QA Playwright Automation Suite',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body className="antialiased min-h-screen flex flex-col">{children}</body>
    </html>
  );
}
