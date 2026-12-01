import type { Metadata } from 'next';
import { Provider } from '@/components/provider';
import './global.css';

export const metadata: Metadata = {
  title: 'Rose Guardian Guide — PDX Queer Social',
  description: 'Member Guide, Server Map & Bot Command Reference for PDX Queer Social (18+)',
  metadataBase: new URL('https://feathermourn.github.io'),
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex flex-col min-h-screen font-sans">
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
