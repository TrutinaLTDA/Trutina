import type { Metadata } from 'next';
import { COMPANY, LegalPage } from '../_legal/legal-page';

export const metadata: Metadata = { title: 'Exclusão de dados — Trutina', description: 'Como pedir a exclusão dos seus dados pessoais tratados pela Trutina.' };

export default function ExclusaoDeDados() {
  return <LegalPage eyebrow="DOCUMENTOS LEGAIS" title="Como pedir a exclusão dos seus dados">
    <section><h2>Como pedir</h2>
      <p>Você pode pedir a exclusão dos dados pessoais que a Trutina trata sobre você, inclusive o histórico de conversas pelo WhatsApp, de uma destas formas:</p>
      <ol>
        <li>Envie um e-mail para <a href={`mailto:${COMPANY.email}?subject=Exclus%C3%A3o%20de%20dados`}>{COMPANY.email}</a> com o assunto "Exclusão de dados", informando o número de telefone usado nas conversas.</li>
        <li>Ou escreva "excluir meus dados" na própria conversa com a Trutina no WhatsApp.</li>
      </ol>
    </section>
    <section><h2>O que acontece depois</h2>
      <ul>
        <li>Podemos pedir uma confirmação para garantir que o pedido é seu.</li>
        <li>Respondemos em até 15 dias, conforme a LGPD, e informamos quando a exclusão for concluída.</li>
        <li>Excluímos ou anonimizamos mensagens, arquivos e dados de contato das nossas bases e pedimos o mesmo aos provedores que os processam em nosso nome.</li>
        <li>Dados que a lei nos obriga a guardar (por exemplo, registros fiscais de uma compra) são mantidos apenas pelo prazo legal e depois excluídos.</li>
      </ul>
      <p>As cópias das conversas que ficam no seu próprio aplicativo do WhatsApp são controladas por você e pelo WhatsApp.</p>
    </section>
    <section><h2>Contas empresariais conectadas</h2>
      <p>Se a sua empresa conectou uma conta do WhatsApp Business às ferramentas da Trutina pelo login da Meta, você pode remover o acesso nas configurações do seu portfólio empresarial da Meta (Integrações, Apps conectados) e pedir a exclusão dos dados pelo mesmo e-mail.</p>
    </section>
  </LegalPage>;
}
