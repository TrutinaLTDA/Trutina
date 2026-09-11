# Trutina — apresentação institucional

Front-end responsivo em português, apresentando exclusivamente Aprumo e Pretor.
Sem backend, autenticação, formulários, analytics ou acesso aos dados dos apps.

## Desenvolvimento e publicação

- `npm install` respeitando a política de execução de scripts do ambiente.
- `npm run dev` para prévia local.
- `npm run build` para exportação estática em `dist/client`.
- `npx tsc --noEmit` para verificação de tipos.
- Publicação via Sites usando o projeto já registrado em `.openai/hosting.json`.

O adaptador `scripts/windows-cli-exit.mjs` permite que as conexões da pré-renderização
terminem antes da saída forçada do Vinext no Windows/Node 24. Códigos de falha são preservados.
Dependências e versões do scaffold Sites foram preservadas.

## Conteúdo e identidade

- Marca Trutina: SVGs oficiais da release 1.1.0 em `ID_Visual/Trutina_Identidade_Visual_Oficial_07-09`.
- Aprumo: ícone oficial Prumo Clássico e direção Papel & Vinho. Fonte das capacidades:
  `Aprumo/docs/AUDITORIA_APP_2026-09-06.md` e `AUDITORIA_DEFENSIVA_2026-09-08.md`.
- Pretor: ícone oficial Coluna Romana. Fonte: `Pretor/README.md`,
  `Pretor/docs/CRIVO-INTEGRAL-2026-09-08.md` e ADR 0018.
- As interfaces são representações ilustrativas com dados fictícios, sinalizadas na página.
- Os dois produtos permanecem identificados como em desenvolvimento.
- A imagem editorial `public/assets/equilibrio.webp` foi criada com IA para esta apresentação.
- O original PNG e o prompt de criação estão em `design/source/`, preservados para futuras edições.
- Nenhum contato, cliente, depoimento, resultado comercial ou integração homologada foi inventado.

## Verificação

Revisão independente de conteúdo e marca; revisão de acessibilidade e responsividade
por leitura do código. Sem teste visual ou de interação em navegador nesta entrega.
Todos os recursos visuais são locais; não há fontes, imagens ou rastreadores remotos.
