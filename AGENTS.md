# Site institucional da Trutina — instruções para agentes

Use o skill global `khanato` em toda demanda, ajustando a profundidade à tarefa. Instruções do sistema, permissões e pedidos diretos do usuário prevalecem.

Escopo: este projeto, suas tarefas e subpastas. A organização responsável é Trutina.

Consulte também `C:\Trutina\AGENTS.md`. Este arquivo repete o núcleo da regra para projetos abertos isoladamente; a política detalhada tem um único local no cofre.

## Registro obrigatório no Obsidian

Ordem permanente de Vitor, registrada em 11/09/2026: toda alteração realizada nos projetos da Trutina deve ser registrada no cofre e acompanhada da atualização da estrutura afetada.

- Cofre canônico: `C:\Trutina\Obsidian\Trutina` (nome no Obsidian: `Trutina`).
- Antes de alterar o projeto, leia `C:\Trutina\Obsidian\Trutina\01 - Trutina\Política de atualização dos projetos.md`.
- Ao concluir cada conjunto coerente de mudanças, inclusive código, documentos, configuração, design ou decisão adotada: atualize a ficha do projeto e crie uma nota `type: change` com data, organização, projeto, motivo, arquivos/fontes, verificações reais e pendências.
- Atualize os links, índices, decisões e diagramas afetados. Use `90 - Modelos/Modelo de projeto.md` e `90 - Modelos/Modelo de alteração.md` do cofre. Crie apenas a estrutura necessária ao conteúdo; preserve a hierarquia Trutina → Aprumo, Athena, NBCASP e Pretor.
- Releia os arquivos antes de salvar, preserve alterações de outras tarefas e não sobrescreva um registro histórico. Cada tarefa escreve um registro de alteração com nome exclusivo; o agente principal consolida registros de seus subagentes.
- Mantenha documentação técnica e ativos mestres nos diretórios de origem; no Obsidian registre síntese e referências. Nunca copie senhas, tokens, `.env`, dados pessoais desnecessários ou arquivos de configuração de autenticação.
- Só informe a documentação como atualizada depois de conferir os arquivos e links. Na entrega, indique a nota criada/atualizada; se houver limitação, registre a pendência de forma explícita.
- Se o cofre estiver inacessível ou a escrita não for permitida, prepare o registro em `docs/obsidian-pending/` no projeto atual, com um identificador único e o destino pretendido, e informe que a incorporação está pendente. Não crie outro cofre nem afirme que sincronizou. Respeite as permissões do ambiente.
- Em projetos novos da Trutina, inclua esta regra nas instruções do projeto e cadastre sua página sob a organização responsável antes de concluir a primeira entrega.

Esta é uma regra de execução dos agentes, não um serviço de vigilância de arquivos. Perguntas sem mudança não exigem registro; alterações pequenas podem ser agrupadas na mesma entrega. Backups e sincronização continuam seguindo os guias do cofre.

## Navegação do projeto

Leia [README.md](README.md) e [docs/CODEBASE_MAP.md](docs/CODEBASE_MAP.md). Restrinja a execução a `C:\Trutina\site`. Os sites dos produtos e seus sistemas têm raízes próprias. Para imagens, consulte [design/README.md](design/README.md); os mestres da marca permanecem no projeto de identidade visual.
