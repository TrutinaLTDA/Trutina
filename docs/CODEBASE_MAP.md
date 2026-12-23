---
last_mapped: 2026-09-15T22:29:29Z
mapping_method: Cartographer com adaptador Codex
coverage: entradas da apresentação, configuração de build e componente de abas
source_revision: fac1d36afd36995068172de5a3ac35ef369c1f7d
---

# Mapa do site institucional da Trutina

[Entrada](../README.md). Revisado em 2026-09-15T22:29:29Z. Raiz: `C:\Trutina\site`.

## Arquitetura e fluxo

```mermaid
flowchart LR
  layout[app/layout.tsx] --> page[app/page.tsx]
  page --> products[app/product-showcase.tsx]
  products --> tabs[components/ui/tabs.tsx]
  page --> assets[public/assets]
  products --> assets
  build[Vinext e Vite] --> output[dist/client]
```

Apresentação em React 19 e Vinext, com exportação estática configurada em `next.config.ts`. A página monta hero, produtos e conteúdo institucional; o componente de produtos apresenta o Colloquens e o Pretor em abas. Os exemplos de interface usam dados fictícios definidos no componente. Não há acesso aos sistemas dos produtos nas entradas examinadas.

## Onde atuar

| Tarefa | Fonte |
| --- | --- |
| Conteúdo, seções e links da página | [app/page.tsx](../app/page.tsx) |
| Produtos e demonstrações ilustrativas | [app/product-showcase.tsx](../app/product-showcase.tsx) |
| E-mail, CNPJ e data dos documentos legais | [app/_legal/legal-page.tsx](../app/_legal/legal-page.tsx) |
| Metadados e idioma | [app/layout.tsx](../app/layout.tsx) |
| Cores, espaçamentos e responsividade | [app/globals.css](../app/globals.css) |
| Comportamento das abas | [components/ui/tabs.tsx](../components/ui/tabs.tsx) |
| Recursos locais e fontes | [design/README.md](../design/README.md) |
| Comandos e versões declaradas | [package.json](../package.json) |
| Exportação e integração Vite | [next.config.ts](../next.config.ts), [vite.config.ts](../vite.config.ts) |
| Ajuste de encerramento do build no Windows | [scripts/windows-cli-exit.mjs](../scripts/windows-cli-exit.mjs) |

## Execução

Na raiz deste site: `npm run dev` para prévia; `npm run build` para exportar em `dist/client`; `npx tsc --noEmit` para tipos. O manifesto exige Node >=22.13.0. `npm run start` referencia um Worker em `dist/server`; para este site exportado, siga o fluxo estático do README e a configuração Sites existente. Publicação é uma operação separada.

`components/ui` contém o catálogo do scaffold; abra apenas os componentes realmente importados pela mudança. `node_modules`, `.next`, `.vinext`, `.wrangler`, `dist` e `outputs` são dependências, caches ou resultados e não são a entrada de leitura.

## Evidência e limites

Conferidos HEAD, staged, unstaged e arquivos novos: antes desta organização, somente `AGENTS.md` estava novo; não havia diferenças tracked. Foram lidos os arquivos vinculados acima, com leitura parcial do componente de abas. O catálogo inteiro não foi auditado. Hashes das fontes estão em `C:\Trutina\Backups\Organizacao-20260915\root\site-sources.json`. A organização altera documentação; não houve build, publicação ou teste em navegador nesta entrega. Releia fontes alteradas antes de confiar neste mapa.


## Sincronização do repositório — 2026-09-26T18:16:44Z

A raiz Git do site foi conferida em `fac1d36afd36995068172de5a3ac35ef369c1f7d`,
igual ao `main` remoto consultado em `TrutinaLTDA/Trutina`. README, instruções,
fontes visuais e este mapa já existiam localmente e são incorporados preservando
seu histórico. A revisão acima permanece uma cobertura parcial de 15/09/2026.

O novo [workflow de CI](../.github/workflows/ci.yml) instala o lockfile sem
scripts de ciclo de vida, confere tipos e produz a exportação estática em
Node 24. A confirmação de cada execução fica no respectivo run do GitHub; a
existência do workflow não comprova aprovação. Não executa implantação, teste
visual nem integração dos produtos. Os ativos e o código do site não foram
alterados nesta consolidação.

Verificação local desta consolidação: instalação exata do lockfile sem scripts,
tipos e build passaram em Windows/Node 24.19.0. O build pré-renderizou duas
rotas. O lint existente reportou 25 erros em fontes inalterados; os detalhes e
limites estão no README. Nenhuma regra de lint foi desativada nesta mudança.
