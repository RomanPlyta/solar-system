import type { Metadata } from 'next';
import { basePath } from '@/basePath';
import './globals.css';

export const metadata: Metadata = {
  title: 'Сонячна система',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="uk">
      <body
        className="min-h-dvh bg-background bg-cover bg-fixed bg-center text-sm text-foreground"
        style={{ backgroundImage: `url(${basePath}/images/background/space-web.webp)` }}
      >
        {children}
      </body>
    </html>
  );
}
