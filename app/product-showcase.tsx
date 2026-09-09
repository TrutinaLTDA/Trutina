'use client';

import { ArrowUpRight, CalendarDays, Check, Headphones, LayoutGrid, MessageCircle, Search, SlidersHorizontal } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const products = [
  { id: 'aprumo', name: 'Aprumo', category: 'Pequenos negócios', number: '01', headline: <>Seu negócio,<br /><em>no prumo.</em></>, description: 'Clientes, conversas, agenda e gestão reunidos para pequenos comerciantes e prestadores de serviço.', features: ['Clientes e conversas', 'Agenda e atendimentos', 'Caixa, estoque e relatórios'], status: 'Em desenvolvimento · beta fechado em preparação' },
  { id: 'pretor', name: 'Pretor', category: 'Operações de suporte', number: '02', headline: <>Cada chamado.<br /><em>Na direção certa.</em></>, description: 'Chamados, conversas e filas para dar contexto ao atendimento e organizar a operação de suporte.', features: ['Tickets e conversas', 'Filas e kanban', 'Busca e vínculos'], status: 'Em desenvolvimento' },
];

function ProductPreview({ product }: { product: string }) {
  const isAprumo = product === 'aprumo';
  return <figure className="preview-figure">
    <div className={`app-preview ${product}-preview`} role="img" aria-label={isAprumo ? 'Representação ilustrativa da agenda do Aprumo com três atendimentos fictícios.' : 'Representação ilustrativa do kanban do Pretor com três chamados fictícios.'}>
      <div aria-hidden="true">
        <div className="preview-topbar"><div className="window-points"><i /><i /><i /></div><span>{isAprumo ? 'aprumo / minha rotina' : 'pretor / atendimento'}</span><SlidersHorizontal size={14} /></div>
        <div className="preview-body">
          <div className="preview-rail"><img src={`/assets/${product}.svg`} width="30" height="30" alt="" /><LayoutGrid size={19} /><span className="rail-selected">{isAprumo ? <CalendarDays size={19} /> : <Headphones size={19} />}</span><MessageCircle size={19} /><Search size={19} /><span className="rail-avatar">{isAprumo ? 'C' : 'T'}</span></div>
          <div className="preview-workspace">
            <div className="preview-heading"><div><p>{isAprumo ? 'ATELIÊ CLARA' : 'EQUIPE DE SUPORTE'}</p><h4>{isAprumo ? 'Um olhar para o seu dia.' : 'Cada demanda, em seu lugar.'}</h4></div><span className="preview-avatar">{isAprumo ? 'C' : 'T'}</span></div>
            {isAprumo ? <>
              <div className="agenda-heading"><strong>Sua agenda</strong><span>Setembro</span></div>
              <div className="calendar-week">{[['SEG','07'],['TER','08'],['QUA','09'],['QUI','10'],['SEX','11']].map(([day,date]) => <div key={day} className={day === 'TER' ? 'selected-day' : ''}><span>{day}</span><strong>{date}</strong></div>)}</div>
              <div className="agenda-entries">{[['09:00','Marina Oliveira','Consultoria de estilo','Confirmado'],['10:30','Lucas Almeida','Ajuste de peça','Pendente'],['14:00','Beatriz Costa','Atendimento','Confirmado']].map(([time,name,service,status])=><div className="agenda-entry" key={name}><span className="entry-time">{time}</span><div><strong>{name}</strong><span>{service}</span></div><span className={`entry-status ${status === 'Pendente' ? 'pending' : ''}`}>{status}</span></div>)}</div>
              <div className="preview-foot"><CalendarDays size={14} /><span>Tempo bem cuidado, do início ao fim.</span></div>
            </> : <>
              <div className="board-heading"><span><LayoutGrid size={14} /> Visão kanban</span><span>Todos os chamados</span></div>
              <div className="ticket-board"><div className="ticket-column"><div className="column-title"><i />Abertos <b>02</b></div><div className="ticket"><span>#001 · ACESSO</span><strong>Acesso à conta</strong><p>Equipe comercial</p><div><span className="ticket-tag">Normal</span><span className="ticket-avatar">MC</span></div></div><div className="ticket"><span>#002 · EQUIPAMENTO</span><strong>Impressora sem conexão</strong><p>Administrativo</p><div><span className="ticket-tag">Normal</span><span className="ticket-avatar">AL</span></div></div></div><div className="ticket-column"><div className="column-title"><i />Em andamento <b>01</b></div><div className="ticket"><span>#003 · SISTEMA</span><strong>Atualização de cadastro</strong><p>Operações</p><div><span className="ticket-tag active">Em análise</span><span className="ticket-avatar">TS</span></div></div></div></div>
              <div className="preview-foot"><MessageCircle size={14} /><span>O contexto acompanha o atendimento.</span></div>
            </>}
          </div>
        </div>
      </div>
    </div>
    <figcaption>Representação ilustrativa · dados fictícios</figcaption>
  </figure>;
}

export function ProductShowcase() {
  return <Tabs defaultValue="aprumo" className="product-tabs">
    <TabsList variant="line" className="product-tab-list" aria-label="Conheça os produtos Trutina">
      {products.map(product=><TabsTrigger className="product-tab" value={product.id} key={product.id}><img src={`/assets/${product.id}.svg`} alt="" width="36" height="36" /><span><strong>{product.name}</strong><span>{product.category}</span></span><ArrowUpRight aria-hidden="true" size={20} /></TabsTrigger>)}
    </TabsList>
    {products.map(product=><TabsContent value={product.id} key={product.id} className={`product-panel ${product.id}-panel`}>
      <div className="product-story"><div className="product-byline"><span>{product.category}</span><span>{product.number} / 02</span></div><h3>{product.headline}</h3><p className="product-description">{product.description}</p><ul className="product-features">{product.features.map(feature=><li key={feature}><Check size={16} aria-hidden="true" />{feature}</li>)}</ul><p className="product-status"><span aria-hidden="true" />{product.status}</p></div>
      <ProductPreview product={product.id} />
    </TabsContent>)}
    <p className="portfolio-note">Produtos em evolução. A apresentação não representa disponibilidade para contratação. Integrações dependem de configuração e validação.</p>
  </Tabs>;
}
