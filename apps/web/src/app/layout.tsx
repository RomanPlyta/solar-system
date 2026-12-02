import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Сонячна система',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="uk">
      <body className="min-h-dvh bg-background bg-[url('/images/background/space-web.webp')] bg-cover bg-fixed bg-center text-sm text-foreground">
        {children}
      </body>
    </html>
  );
}
