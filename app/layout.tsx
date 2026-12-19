import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  title: 'Trutina — Clareza para o que importa',
  description: 'Conheça a Trutina e o Pretor, para a operação de suporte. Gestão em equilíbrio.',
  icons: { icon: '/favicon.svg' },
  openGraph: { title: 'Trutina — Clareza para o que importa', description: 'Clareza para o que importa. Conheça a Trutina e o Pretor.', locale: 'pt_BR', type: 'website' },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
