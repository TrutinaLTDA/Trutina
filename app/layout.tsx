import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  title: 'Trutina — Clareza para o que importa',
  description: 'Conheça a Trutina e seus produtos: Aprumo, para a gestão de pequenos negócios, e Pretor, para a operação de suporte. Gestão em equilíbrio.',
  icons: { icon: '/favicon.svg' },
  openGraph: { title: 'Trutina — Clareza para o que importa', description: 'Uma casa. Diferentes soluções. Conheça Aprumo e Pretor.', locale: 'pt_BR', type: 'website' },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
