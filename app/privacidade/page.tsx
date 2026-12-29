import type { Metadata } from 'next';
import { COMPANY, LegalPage } from '../_legal/legal-page';

export const metadata: Metadata = { title: 'Política de Privacidade — Trutina', description: 'Como a Trutina trata dados pessoais, inclusive no atendimento pelo WhatsApp.' };

export default function Privacidade() {
  return <LegalPage eyebrow="DOCUMENTOS LEGAIS" title="Política de Privacidade" updated="29 de dezembro de 2026">
    <section><h2>1. Quem somos</h2>
      <p>Esta política explica como a Trutina trata dados pessoais. A Trutina é o nome comercial de <strong>{COMPANY.legalName}</strong>, inscrita no CNPJ sob o nº <strong>{COMPANY.cnpj}</strong>, que atua como controladora dos dados aqui descritos, nos termos da Lei nº 13.709/2018 (Lei Geral de Proteção de Dados, LGPD).</p>
      <p>Contato para assuntos de privacidade e com o encarregado pelo tratamento de dados: <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.</p>
    </section>
    <section><h2>2. A que se aplica</h2>
      <p>Esta política vale para este site e para as ferramentas da Trutina, inclusive a nossa plataforma de atendimento que se integra à Plataforma do WhatsApp Business (WhatsApp Cloud API), da Meta, para conversar pelo WhatsApp com quem nos escreve, como clientes e fornecedores, inclusive os da Sensim, loja da Trutina.</p>
    </section>
    <section><h2>3. Dados que tratamos</h2>
      <ul>
        <li><strong>Site:</strong> este site não usa formulários, cookies de rastreamento nem ferramentas de analytics. O provedor de hospedagem pode registrar dados técnicos de acesso, como endereço IP e navegador, para segurança e funcionamento.</li>
        <li><strong>Atendimento pelo WhatsApp:</strong> quando você conversa com a Trutina pelo WhatsApp, tratamos seu número de telefone, o nome do seu perfil, o conteúdo das mensagens e arquivos que você enviar (textos, imagens, áudios, documentos), a data e o horário das mensagens e os status de entrega e leitura informados pelo WhatsApp.</li>
        <li><strong>Histórico e agenda:</strong> as mensagens trocadas com o nosso número antes de ele entrar na plataforma, o nome salvo na nossa agenda, se você é cliente ou fornecedor e, no caso de fornecedor, a empresa em que trabalha.</li>
        <li><strong>Perguntas da equipe:</strong> o que a nossa equipe pergunta à inteligência artificial sobre as conversas, e as respostas dela.</li>
        <li><strong>Informações de pedidos:</strong> dados que você nos fornecer para negociar ou concluir uma compra, como nome, endereço de entrega e produtos de interesse.</li>
        <li><strong>Contas empresariais conectadas:</strong> quando uma empresa conecta sua conta do WhatsApp Business às nossas ferramentas pelo login da Meta, recebemos os identificadores da conta e do número de telefone e as permissões concedidas, apenas para operar o serviço para essa empresa.</li>
      </ul>
    </section>
    <section><h2>4. Para que usamos os dados</h2>
      <ul>
        <li>Responder às suas mensagens, tirar dúvidas e prestar atendimento.</li>
        <li>Negociar, registrar e acompanhar pedidos, entregas e pagamentos.</li>
        <li>Negociar com fornecedores e manter corretos os combinados, mesmo quando mais de uma pessoa da empresa fala conosco.</li>
        <li>Oferecer nossos serviços, como a criação de sites, a quem já é nosso cliente ou aceitou o contato. Para não receber ofertas, basta pedir.</li>
        <li>Manter o histórico das conversas para dar continuidade ao atendimento.</li>
        <li>Consultar e resumir as conversas, com apoio de inteligência artificial, para acompanhar pedidos, prazos e pendências.</li>
        <li>Enviar mensagens que você solicitou ou autorizou, respeitando as regras do WhatsApp.</li>
        <li>Garantir a segurança, prevenir fraudes e cumprir obrigações legais.</li>
      </ul>
      <p>As bases legais são a execução de contrato e de procedimentos preliminares a pedido do titular, o legítimo interesse em prestar um bom atendimento, em organizar as nossas conversas, em negociar com fornecedores e em oferecer nossos serviços, o cumprimento de obrigação legal e, quando exigido, o seu consentimento (art. 7º da LGPD).</p>
    </section>
    <section><h2>5. Atendimento com apoio de inteligência artificial</h2>
      <p>As respostas no WhatsApp podem ser preparadas e enviadas automaticamente por um assistente de inteligência artificial, mesmo que você ainda não seja nosso cliente ou fornecedor. Ele segue regras definidas pela Trutina (por exemplo, preços e limites de desconto) e pode negociar dentro delas. Para isso, enviamos à Anthropic, fornecedora do modelo Claude, o conteúdo da conversa necessário à resposta e o nome do seu perfil, com processamento nos Estados Unidos. Os áudios são transformados em texto em nosso próprio computador, e só o texto pode ser enviado. As fotos podem ser enviadas para reconhecer o produto, sem o seu nome e sem o seu telefone. Arquivos em PDF podem ser enviados à Anthropic para ler pedidos e tabelas de preços, com os dados escritos neles. Para confirmar um produto, podemos pesquisar na internet só o nome e a marca dele. Evite enviar senhas, números de cartão, fotos de documentos ou de outras pessoas. Você pode pedir a qualquer momento para falar com uma pessoa e para uma pessoa rever o que a inteligência artificial decidiu.</p>
      <p>Se uma pessoa da equipe estiver atendendo você e demorar a responder, o assistente pode voltar à conversa. Ele recebe também as mensagens trocadas com essa pessoa. Na primeira resposta da inteligência artificial depois da volta, ele avisa de novo que é um assistente automático. Se você pediu uma pessoa, ele só volta depois que alguém da equipe assumir a conversa.</p>
      <p>A nossa equipe também pode fazer perguntas à inteligência artificial sobre as conversas, por exemplo, quem espera resposta ou o que foi combinado. Para isso, a nossa plataforma envia à Anthropic o seu nome e as mensagens necessárias à pergunta, com processamento nos Estados Unidos. O telefone do cadastro não vai, mas o que foi escrito nas mensagens pode ir como está. Nesse caso, a inteligência artificial responde só à nossa equipe: ela não envia mensagens a você nem muda a conversa.</p>
      <p>Se ainda não sabemos se você é cliente ou fornecedor, o nosso programa procura pistas nas suas mensagens, inclusive nas antigas, em nosso próprio computador. Nesse caso, também podemos enviar à Anthropic as mensagens antigas da nossa conversa, inclusive as de antes de o número entrar na plataforma, mas só para responder a você. Se você é nosso cliente ou fornecedor, podemos enviar à Anthropic também as mensagens antigas da nossa conversa, inclusive as de antes de o número entrar na plataforma, para responder a você e para as perguntas da equipe. Assim, a inteligência artificial leva em conta o que já foi dito e combinado. Quando mais de uma pessoa do mesmo fornecedor fala conosco, também podemos enviar essas conversas juntas. A inteligência artificial as compara e avisa só a nossa equipe do que não combina. Nessa comparação, o nome e o telefone do cadastro não vão, mas o que foi escrito nas mensagens pode ir como está. A inteligência artificial que responde a uma pessoa não recebe a conversa da outra. Pelo contrato, a Anthropic não pode usar as mensagens para treinar modelos. Se você não quiser que a inteligência artificial leia as suas mensagens, nem no atendimento nem nas perguntas da equipe, peça para falar com uma pessoa e diga isso a ela, ou escreva para <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.</p>
    </section>
    <section><h2>6. Com quem compartilhamos</h2>
      <ul>
        <li><strong>Meta Platforms (WhatsApp):</strong> as mensagens trafegam pela Plataforma do WhatsApp Business, sujeita às políticas da Meta e do WhatsApp.</li>
        <li><strong>Provedores de infraestrutura e de inteligência artificial:</strong> serviços de hospedagem, banco de dados e IA que processam dados em nosso nome, apenas para as finalidades acima.</li>
        <li><strong>Autoridades:</strong> quando houver obrigação legal ou ordem judicial.</li>
      </ul>
      <p>Não vendemos dados pessoais.</p>
      <p>Alguns provedores tratam dados fora do Brasil. A Anthropic guarda os dados nos Estados Unidos. Eles vão pela internet, com conexão criptografada, a cada resposta ou pergunta, só para as finalidades desta política. Empresas do grupo dela também podem tratar os dados em outros países onde atuam, para suporte e segurança. A Anthropic trata os dados em nosso nome, e a Trutina responde a você por isso. A transferência internacional segue as hipóteses previstas na LGPD.</p>
    </section>
    <section><h2>7. Por quanto tempo guardamos</h2>
      <p>Guardamos os dados enquanto forem necessários ao atendimento e ao relacionamento comercial, e pelo prazo exigido por obrigações legais e fiscais. Depois disso, os dados são excluídos ou anonimizados. O que a nossa plataforma envia à Anthropic é apagado por ela em até 30 dias, salvo o que a lei ou a revisão de segurança dela exigir por mais tempo.</p>
    </section>
    <section><h2>8. Seus direitos</h2>
      <p>Você pode pedir confirmação do tratamento, acesso, correção, anonimização, portabilidade, informações sobre compartilhamento, revogação do consentimento e exclusão dos seus dados (art. 18 da LGPD). Para isso, escreva para <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>. Veja também a página <a href="/exclusao-de-dados">Exclusão de dados</a>. Você também pode apresentar reclamação à Autoridade Nacional de Proteção de Dados (ANPD).</p>
    </section>
    <section><h2>9. Segurança</h2>
      <p>Adotamos medidas técnicas e administrativas para proteger os dados, como controle de acesso, conexões criptografadas e registro de operações. Nenhum sistema é totalmente imune a incidentes; se ocorrer um incidente relevante, comunicaremos os titulares e a ANPD conforme a lei.</p>
    </section>
    <section><h2>10. Alterações</h2>
      <p>Podemos atualizar esta política. A data da última atualização fica no topo desta página.</p>
    </section>
  </LegalPage>;
}
