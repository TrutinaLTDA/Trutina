import { Check, Headphones, LayoutGrid, MessageCircle, Search, SlidersHorizontal } from 'lucide-react';

const product = {
  id: 'pretor',
  name: 'Pretor',
  category: 'Operações de suporte',
  headline: <>Cada chamado.<br /><em>Na direção certa.</em></>,
  description: 'Chamados, conversas e filas para dar contexto ao atendimento e organizar a operação de suporte.',
  features: ['Tickets e conversas', 'Filas e kanban', 'Busca e vínculos'],
  status: 'Em desenvolvimento',
};

function ProductPreview() {
  return <figure className="preview-figure">
    <div className="app-preview pretor-preview" role="img" aria-label="Representação ilustrativa do kanban do Pretor com três chamados fictícios.">
      <div aria-hidden="true">
        <div className="preview-topbar"><div className="window-points"><i /><i /><i /></div><span>pretor / atendimento</span><SlidersHorizontal size={14} /></div>
        <div className="preview-body">
          <div className="preview-rail"><img src="/assets/pretor.svg" width="30" height="30" alt="" /><LayoutGrid size={19} /><span className="rail-selected"><Headphones size={19} /></span><MessageCircle size={19} /><Search size={19} /><span className="rail-avatar">T</span></div>
          <div className="preview-workspace">
            <div className="preview-heading"><div><p>EQUIPE DE SUPORTE</p><h4>Cada demanda, em seu lugar.</h4></div><span className="preview-avatar">T</span></div>
            <div className="board-heading"><span><LayoutGrid size={14} /> Visão kanban</span><span>Todos os chamados</span></div>
            <div className="ticket-board"><div className="ticket-column"><div className="column-title"><i />Abertos <b>02</b></div><div className="ticket"><span>#001 · ACESSO</span><strong>Acesso à conta</strong><p>Equipe comercial</p><div><span className="ticket-tag">Normal</span><span className="ticket-avatar">MC</span></div></div><div className="ticket"><span>#002 · EQUIPAMENTO</span><strong>Impressora sem conexão</strong><p>Administrativo</p><div><span className="ticket-tag">Normal</span><span className="ticket-avatar">AL</span></div></div></div><div className="ticket-column"><div className="column-title"><i />Em andamento <b>01</b></div><div className="ticket"><span>#003 · SISTEMA</span><strong>Atualização de cadastro</strong><p>Operações</p><div><span className="ticket-tag active">Em análise</span><span className="ticket-avatar">TS</span></div></div></div></div>
            <div className="preview-foot"><MessageCircle size={14} /><span>O contexto acompanha o atendimento.</span></div>
          </div>
        </div>
      </div>
    </div>
    <figcaption>Representação ilustrativa · dados fictícios</figcaption>
  </figure>;
}

export function ProductShowcase() {
  return <div className="product-tabs">
    <article className={`product-panel ${product.id}-panel`} aria-label={product.name}>
      <div className="product-story"><div className="product-byline"><span>{product.category}</span><span>{product.name}</span></div><h3>{product.headline}</h3><p className="product-description">{product.description}</p><ul className="product-features">{product.features.map(feature=><li key={feature}><Check size={16} aria-hidden="true" />{feature}</li>)}</ul><p className="product-status"><span aria-hidden="true" />{product.status}</p></div>
      <ProductPreview />
    </article>
    <p className="portfolio-note">Produto em evolução. A apresentação não representa disponibilidade para contratação. Integrações dependem de configuração e validação.</p>
  </div>;
}
