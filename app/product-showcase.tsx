'use client';

import { ArrowUpRight, Check, Clock, Headphones, House, LayoutGrid, MessageCircle, MessageSquare, Search, SlidersHorizontal, TextAlignStart } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

type PreviewProps = { id: string; label: string; screen: string; team: string; title: string; foot: string; avatar: string; rail: React.ReactNode; children: React.ReactNode };

function PreviewFrame({ id, label, screen, team, title, foot, avatar, rail, children }: PreviewProps) {
  return <figure className="preview-figure">
    <div className={`app-preview ${id}-preview`} role="img" aria-label={label}>
      <div aria-hidden="true">
        <div className="preview-topbar"><div className="window-points"><i /><i /><i /></div><span>{id} / {screen}</span><SlidersHorizontal size={14} /></div>
        <div className="preview-body">
          <div className="preview-rail"><img src={`/assets/${id}.svg`} width="30" height="30" alt="" />{rail}<span className="rail-avatar">{avatar}</span></div>
          <div className="preview-workspace">
            <div className="preview-heading"><div><p>{team}</p><h4>{title}</h4></div><span className="preview-avatar">{avatar}</span></div>
            {children}
            <div className="preview-foot"><MessageCircle size={14} /><span>{foot}</span></div>
          </div>
        </div>
      </div>
    </div>
    <figcaption>Representação ilustrativa · dados fictícios</figcaption>
  </figure>;
}

function ColloquensPreview() {
  return <PreviewFrame
    id="colloquens"
    label="Representação ilustrativa das conversas do Colloquens com quatro clientes fictícios."
    screen="conversas"
    team="EQUIPE DE ATENDIMENTO"
    title="Cada conversa, com quem cuida."
    foot="O histórico acompanha a conversa."
    avatar="A"
    rail={<><House size={19} /><span className="rail-selected"><MessageSquare size={19} /></span><TextAlignStart size={19} /><Clock size={19} /></>}
  >
    <div className="chat-board">
      <div className="chat-list">
        <div className="chat-row current"><div><strong>Joana Prado</strong><span>13:24</span></div><p>E vocês entregam no centro?</p><span className="chat-tag waiting">Espera você</span></div>
        <div className="chat-row"><div><strong>Caio Nunes</strong><span>13:18</span></div><p>Oi! Vocês fazem encomenda?</p><span className="chat-tag">Nova</span></div>
        <div className="chat-row"><div><strong>Bruna Sales</strong><span>13:10</span></div><p>Obrigada! Ficou ótimo.</p><span className="chat-tag">Com uma pessoa</span></div>
        <div className="chat-row"><div><strong>Rui Teles</strong><span>Ontem</span></div><p>Que horas vocês abrem?</p><span className="chat-tag">Encerrada</span></div>
      </div>
      <div className="chat-thread">
        <div className="chat-head"><strong>Joana Prado</strong><span className="chat-action">Assumir a conversa</span></div>
        <div className="chat-bubble"><span>Cliente, 13:22</span><p>Boa tarde! Que horas vocês fecham?</p></div>
        <div className="chat-bubble reply"><span>Resposta automática, 13:22</span><p>Boa tarde! Hoje atendemos até as 18h.</p></div>
        <div className="chat-bubble"><span>Cliente, 13:24</span><p>E vocês entregam no centro?</p></div>
        <div className="chat-reason"><strong>Por que espera você</strong><p>Este assunto ainda não tem resposta pronta.</p></div>
      </div>
    </div>
  </PreviewFrame>;
}

function PretorPreview() {
  return <PreviewFrame
    id="pretor"
    label="Representação ilustrativa do kanban do Pretor com três chamados fictícios."
    screen="atendimento"
    team="EQUIPE DE SUPORTE"
    title="Cada demanda, em seu lugar."
    foot="O contexto acompanha o atendimento."
    avatar="T"
    rail={<><LayoutGrid size={19} /><span className="rail-selected"><Headphones size={19} /></span><MessageCircle size={19} /><Search size={19} /></>}
  >
    <div className="board-heading"><span><LayoutGrid size={14} /> Visão kanban</span><span>Todos os chamados</span></div>
    <div className="ticket-board"><div className="ticket-column"><div className="column-title"><i />Abertos <b>02</b></div><div className="ticket"><span>#001 · ACESSO</span><strong>Acesso à conta</strong><p>Equipe comercial</p><div><span className="ticket-tag">Normal</span><span className="ticket-avatar">MC</span></div></div><div className="ticket"><span>#002 · EQUIPAMENTO</span><strong>Impressora sem conexão</strong><p>Administrativo</p><div><span className="ticket-tag">Normal</span><span className="ticket-avatar">AL</span></div></div></div><div className="ticket-column"><div className="column-title"><i />Em andamento <b>01</b></div><div className="ticket"><span>#003 · SISTEMA</span><strong>Atualização de cadastro</strong><p>Operações</p><div><span className="ticket-tag active">Em análise</span><span className="ticket-avatar">TS</span></div></div></div></div>
  </PreviewFrame>;
}

const products = [
  {
    id: 'colloquens',
    name: 'Colloquens',
    category: 'Atendimento pelo WhatsApp',
    headline: <>Toda conversa.<br /><em>Bem cuidada.</em></>,
    description: 'O WhatsApp da empresa em um só painel. Quem atende assume, responde e encerra cada conversa, com o histórico à vista.',
    features: ['Conversas e histórico', 'Respostas prontas e horários', 'WhatsApp pela API oficial da Meta'],
    status: 'Em desenvolvimento',
    preview: <ColloquensPreview />,
  },
  {
    id: 'pretor',
    name: 'Pretor',
    category: 'Operações de suporte',
    headline: <>Cada chamado.<br /><em>Na direção certa.</em></>,
    description: 'Chamados, conversas e filas para dar contexto ao atendimento e organizar a operação de suporte.',
    features: ['Tickets e conversas', 'Filas e kanban', 'Busca e vínculos'],
    status: 'Em desenvolvimento',
    preview: <PretorPreview />,
  },
];

export function ProductShowcase() {
  return <Tabs defaultValue={products[0].id} className="product-tabs">
    <TabsList variant="line" className="product-tab-list" aria-label="Conheça os produtos da Trutina">
      {products.map(product=><TabsTrigger className="product-tab" value={product.id} key={product.id}><img src={`/assets/${product.id}.svg`} alt="" width="36" height="36" /><span><strong>{product.name}</strong><span>{product.category}</span></span><ArrowUpRight aria-hidden="true" size={20} /></TabsTrigger>)}
    </TabsList>
    {products.map((product, index)=><TabsContent value={product.id} key={product.id} keepMounted className={`product-panel ${product.id}-panel`}>
      <div className="product-story"><div className="product-byline"><span>{product.category}</span><span>{`0${index + 1} / 0${products.length}`}</span></div><h3>{product.headline}</h3><p className="product-description">{product.description}</p><ul className="product-features">{product.features.map(feature=><li key={feature}><Check size={16} aria-hidden="true" />{feature}</li>)}</ul><p className="product-status"><span aria-hidden="true" />{product.status}</p></div>
      {product.preview}
    </TabsContent>)}
    <p className="portfolio-note">Produtos em evolução. A apresentação não representa disponibilidade para contratação. Integrações dependem de configuração e validação. WhatsApp é uma marca da Meta.</p>
  </Tabs>;
}
