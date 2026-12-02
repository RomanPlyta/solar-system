import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Сонячна система',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="uk">
      <body className="bg-background text-body text-foreground">{children}</body>
    </html>
  );
}
