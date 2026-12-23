import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  title: 'Trutina — Clareza para o que importa',
  description: 'Conheça a Trutina e seus produtos: Colloquens, para o atendimento pelo WhatsApp, e Pretor, para a operação de suporte. Gestão em equilíbrio.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 20x20 24x24 32x32 48x48 64x64', type: 'image/x-icon' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: { title: 'Trutina — Clareza para o que importa', description: 'Uma casa. Diferentes soluções. Conheça Colloquens e Pretor.', locale: 'pt_BR', type: 'website' },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
