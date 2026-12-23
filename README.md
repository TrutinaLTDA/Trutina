# Trutina — apresentação institucional

Front-end responsivo em português, apresentando a Trutina, o Colloquens e o Pretor.
Sem backend, autenticação, formulários, analytics ou acesso aos dados dos apps.

## Leitura e fronteira

Raiz exclusiva: `C:\Trutina\site`. Este é o site institucional da Trutina. O Colloquens e o Pretor aparecem como conteúdo de apresentação. O código, os dados e os ambientes deles são projetos separados.

1. [AGENTS.md](AGENTS.md): instruções aplicáveis.
2. [Mapa do site](docs/CODEBASE_MAP.md): entradas, dependências e arquivos por tarefa.
3. [Fontes visuais](design/README.md): originais, derivados e materiais de apresentação.

## Desenvolvimento e publicação

- `npm install` respeitando a política de execução de scripts do ambiente.
- `npm run dev` para prévia local.
- `npm run build` para exportação estática em `dist/client`.
- `npx tsc --noEmit` para verificação de tipos.
- Publicação em www.trutina.com.br pelo GitHub Pages, via workflow `.github/workflows/pages.yml`.

O adaptador `scripts/windows-cli-exit.mjs` permite que as conexões da pré-renderização
terminem antes da saída forçada do Vinext no Windows/Node 24. Códigos de falha são preservados.
Dependências e versões do scaffold Sites foram preservadas.

## Conteúdo e identidade

- Marca Trutina: SVGs da versão 2.0.0 em `ID_Visual/Trutina_Identidade_Visual_Oficial_2.0.0`.
  O site usa a assinatura horizontal reduzida: `trutina-color.svg` em fundo claro e `trutina-negative.svg` em fundo escuro.
- Ícones: `public/favicon.ico` mostra só o Y até 20 px e o símbolo completo a partir de 24 px.
  `public/apple-touch-icon.png` e `public/icon-192.png` atendem celulares.
- Colloquens: `colloquens-logo-negative.svg` é o logo oficial para fundo escuro, sem alteração.
  `colloquens.svg` é o ícone oficial em vetor, com as mesmas formas do logo. A fonte dos dois é o repositório do produto.
- Os textos do Colloquens só citam funções que o produto já tem.
- Pretor: ícone oficial Coluna Romana. Fonte: `Pretor/README.md`,
  `Pretor/docs/CRIVO-INTEGRAL-2026-09-08.md` e ADR 0018.
- As interfaces são representações ilustrativas com dados fictícios, sinalizadas na página.
- Os produtos permanecem identificados como em desenvolvimento.
- A imagem editorial `public/assets/equilibrio.webp` foi criada com IA para esta apresentação.
- O original PNG e o prompt de criação estão em `design/source/`, preservados para futuras edições.
- E-mail do site: `contato@trutina.com.br`, definido só em `app/_legal/legal-page.tsx`.
- Nenhum contato, cliente, depoimento, resultado comercial ou integração homologada foi inventado.

## Verificação da implementação anterior

Revisão independente de conteúdo e marca; revisão de acessibilidade e responsividade
por leitura do código. Sem teste visual ou de interação em navegador nesta entrega.
Todos os recursos visuais são locais; não há fontes, imagens ou rastreadores remotos.

## Repositório e validação contínua

Repositório canônico: [TrutinaLTDA/Trutina](https://github.com/TrutinaLTDA/Trutina).
A sincronização documental conserva a separação entre o site institucional e os produtos.
O workflow [Site validation](.github/workflows/ci.yml) verifica tipos e build
estático em Node 24 para PRs e alterações em `main`, com dependências do lockfile
e scripts de instalação desabilitados. Ele não publica o site.

Na consolidação de 26/09/2026, `npm ci --ignore-scripts --no-audit --no-fund`,
`tsc --noEmit` e `npm run build` passaram em Node 24.19.0 no worktree Windows.
O lint completo foi executado e apontou 25 erros já presentes nos fontes sem
alterações: regras de acessibilidade, React Compiler, imagens e interpolação de
tipos, sobretudo no catálogo `components/ui`. Essa dívida permanece pendente;
as regras não foram reduzidas e o lint ainda não integra o CI bloqueante.
Não houve teste visual/interativo nem nova publicação do site.
