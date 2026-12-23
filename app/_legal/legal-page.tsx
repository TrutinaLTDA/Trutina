import { ArrowUpRight } from 'lucide-react';

export const COMPANY = {
  brand: 'Trutina',
  legalName: '67.618.250 VITOR VINICIUS PORTO',
  cnpj: '67.618.250/0001-60',
  email: 'contato@trutina.com.br',
  updated: '23 de dezembro de 2026',
};

export function LegalFooter() {
  return <footer className="site-footer frame">
    <img src="/assets/trutina-color.svg" alt="Trutina" width="184" height="56" />
    <nav aria-label="Documentos legais" className="legal-links"><a href="/privacidade">Privacidade</a><a href="/termos">Termos de uso</a><a href="/exclusao-de-dados">Exclusão de dados</a></nav>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Trutina · {COMPANY.legalName} · CNPJ {COMPANY.cnpj}</span><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></div>
  </footer>;
}

export function LegalPage({ eyebrow, title, updated = COMPANY.updated, children }: { eyebrow: string; title: string; updated?: string; children: React.ReactNode }) {
  return <>
    <a href="#conteudo" className="skip-link">Pular para o conteúdo</a>
    <div className="opening">
      <header className="site-header frame">
        <a href="/" aria-label="Trutina, início" className="brand-link"><img src="/assets/trutina-negative.svg" alt="Trutina" width="184" height="56" /></a>
        <a className="header-link" href="/">Voltar ao site <ArrowUpRight size={17} aria-hidden="true" /></a>
      </header>
    </div>
    <main id="conteudo" className="legal frame">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p className="legal-updated">Última atualização: {updated}</p>
      {children}
    </main>
    <LegalFooter />
  </>;
}
