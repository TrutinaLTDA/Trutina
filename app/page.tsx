import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { ProductShowcase } from './product-showcase';
import { COMPANY } from './_legal/legal-page';

export default function Home() {
  return <>
    <a href="#conteudo" className="skip-link">Pular para o conteúdo</a>
    <div className="opening" id="inicio">
      <header className="site-header frame">
        <a href="#inicio" aria-label="Trutina, início" className="brand-link"><img src="/assets/trutina-negative.svg" alt="Trutina" width="184" height="56" /></a>
        <nav aria-label="Navegação principal"><a href="#produtos">Nossos produtos</a><a href="#essencia">A Trutina</a></nav>
        <a className="header-link" href="#produtos">Explore nosso universo <ArrowUpRight size={17} aria-hidden="true" /></a>
      </header>
    </div><main id="conteudo"><div className="opening">
      <div>
        <section className="hero frame" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> SOFTWARE COM PROPÓSITO</p>
            <h1 id="hero-title">Clareza para<br />o que <em>importa.</em></h1>
            <p className="hero-description">Produtos que dão forma à organização.<br />E espaço para você seguir em frente.</p>
            <a className="button button-sand" href="#produtos">Conheça nossos produtos <ArrowUpRight size={19} aria-hidden="true" /></a>
            <div className="hero-signature"><span>GESTÃO EM EQUILÍBRIO.</span><span>POR TRUTINA.</span></div>
          </div>
          <figure className="hero-art"><img src="/assets/equilibrio.webp" alt="Uma esfera de pedra clara em equilíbrio sobre um bloco de mármore verde." width="1536" height="1024" fetchPriority="high" /><figcaption><span>O essencial encontra seu lugar.</span><span>TRUTINA — 01</span></figcaption></figure>
        </section>
        <div className="hero-bottom frame"><p>Uma casa. Diferentes soluções.</p><div><img src="/assets/colloquens-logo-negative.svg" alt="Colloquens" width="633" height="104" /><span className="pretor-word">PRE<span>TOR</span></span></div><a href="#produtos" aria-label="Descer para os produtos"><ArrowDown size={21} aria-hidden="true" /></a></div>
      </div>
    </div>
    <section id="produtos" className="portfolio frame section-space" aria-labelledby="portfolio-title">
      <div className="section-heading"><p className="eyebrow">01 / NOSSO PORTFÓLIO</p><div><h2 id="portfolio-title">Duas vocações.<br /><em>A mesma essência.</em></h2><p>Do WhatsApp da empresa à operação de suporte.<br />Encontre a solução que conversa com a sua rotina.</p></div></div>
      <ProductShowcase />
    </section>
    <section id="essencia" className="essence frame section-space" aria-labelledby="essence-title"><div className="essence-intro"><p className="eyebrow">02 / A TRUTINA</p><h2 id="essence-title">O cuidado<br />está <em>na base.</em></h2></div><div className="essence-body"><p className="essence-lead">Acreditamos que um bom software começa entendendo o trabalho de quem o usa.</p><p>Por isso, cada produto da Trutina tem uma vocação própria. O Colloquens olha para quem atende clientes pelo WhatsApp. O Pretor, para quem cuida do suporte. Duas frentes unidas pelo mesmo compromisso com clareza e organização.</p><div className="principles"><div><span>01</span><h3>Clareza</h3><p>Enxergar o que precisa de atenção.</p></div><div><span>02</span><h3>Ordem</h3><p>Dar um lugar a cada parte do trabalho.</p></div><div><span>03</span><h3>Direção</h3><p>Entender o próximo passo.</p></div></div></div></section>
    <section className="closing" aria-labelledby="closing-title"><div className="frame"><p className="eyebrow">DIFERENTES ROTINAS. UM MESMO PROPÓSITO.</p><h2 id="closing-title">Mais espaço para<br /><em>o que faz sentido.</em></h2><a className="button button-sand" href="#produtos">Encontre o seu produto <ArrowUpRight size={19} aria-hidden="true" /></a><div className="closing-signature"><span>COLLOQUENS</span><span aria-hidden="true">/</span><span>PRETOR</span></div></div></section></main>
    <footer className="site-footer frame"><img src="/assets/trutina-color.svg" alt="Trutina" width="184" height="56" /><p>Clareza. Ordem. Direção.</p><a href="#inicio">Voltar ao início <ArrowUpRight size={16} aria-hidden="true" /></a><nav aria-label="Documentos legais" className="legal-links"><a href="/privacidade">Privacidade</a><a href="/termos">Termos de uso</a><a href="/exclusao-de-dados">Exclusão de dados</a></nav><div className="footer-bottom"><span>© {new Date().getFullYear()} Trutina · {COMPANY.legalName} · CNPJ {COMPANY.cnpj}</span><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></div></footer>
  </>;
}
