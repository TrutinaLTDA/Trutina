import type { Metadata } from 'next';
import { COMPANY, LegalPage } from '../_legal/legal-page';

export const metadata: Metadata = { title: 'Termos de Uso — Trutina', description: 'Condições de uso do site e dos canais de atendimento da Trutina.' };

export default function Termos() {
  return <LegalPage eyebrow="DOCUMENTOS LEGAIS" title="Termos de Uso">
    <section><h2>1. Sobre estes termos</h2>
      <p>Estes termos regem o uso deste site e dos canais de atendimento da Trutina, nome comercial de <strong>{COMPANY.legalName}</strong>, CNPJ <strong>{COMPANY.cnpj}</strong>. Ao usar o site ou conversar conosco, você concorda com estes termos e com a nossa <a href="/privacidade">Política de Privacidade</a>.</p>
    </section>
    <section><h2>2. Atendimento pelo WhatsApp</h2>
      <ul>
        <li>O atendimento pelo WhatsApp usa a Plataforma do WhatsApp Business, da Meta, e também está sujeito aos termos e políticas do WhatsApp.</li>
        <li>Algumas respostas podem ser geradas automaticamente por um assistente de inteligência artificial. Você pode pedir para falar com uma pessoa a qualquer momento.</li>
        <li>Preços, condições e disponibilidade informados na conversa valem para aquela negociação e só se confirmam com a conclusão do pedido.</li>
        <li>Você pode parar de receber mensagens a qualquer momento, respondendo "parar" ou bloqueando o número.</li>
      </ul>
    </section>
    <section><h2>3. Uso adequado</h2>
      <p>Não use nossos canais para enviar conteúdo ilegal, ofensivo, fraudulento ou que viole direitos de terceiros. Podemos encerrar o atendimento em caso de abuso.</p>
    </section>
    <section><h2>4. Propriedade intelectual</h2>
      <p>A marca Trutina, os textos, as imagens e os demais elementos deste site pertencem à Trutina ou a seus licenciantes e não podem ser usados sem autorização.</p>
    </section>
    <section><h2>5. Responsabilidade</h2>
      <p>Trabalhamos para manter o site e o atendimento disponíveis e corretos, mas eles podem passar por interrupções. Os direitos do consumidor previstos no Código de Defesa do Consumidor permanecem garantidos.</p>
    </section>
    <section><h2>6. Lei e foro</h2>
      <p>Estes termos seguem a legislação brasileira. Fica eleito o foro do domicílio do consumidor, quando aplicável, ou o da sede da Trutina.</p>
    </section>
    <section><h2>7. Contato</h2>
      <p>Dúvidas sobre estes termos: <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.</p>
    </section>
  </LegalPage>;
}
