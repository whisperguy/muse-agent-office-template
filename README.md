# Muse Agent Office Template

Modelo genérico e reutilizável de um escritório virtual em pixel art para
visualizar uma equipe de agentes de IA trabalhando: salas, TVs de
monitoramento, balcão de ordens, fila de aprovação, estante de skills e
diário de atividades.

> Este repositório é um **modelo**. Todos os nomes, números e rotinas aqui
> são fictícios e rotulados como exemplo. Nenhum dado real de nenhuma
> pessoa, conta ou instalação faz parte dele.

## O que tem no escritório

- **Layout** em salas: sala do assistente-chefe, sala de monitoramento com
  2 TVs, balcão de ordens, estante de skills e fila de aprovação
  (detalhes em `docs/layout.md`).
- **Agentes** com papéis genéricos e configuráveis (`docs/agents.md`).
- **TVs de monitoramento**: uma de uso do plano (% + data de renovação) e
  outra de espaço livre. Atualizam no intervalo configurado (ex.: de hora em hora, em silêncio) + botão manual. No modelo, só
  números fictícios (`docs/monitoring-tvs.md`).
- **Fila de aprovação** obrigatória antes de usar skill nova, publicar
  qualquer coisa, gastar, apagar ou falar com outras pessoas
  (`docs/approval-queue.md`).
- **Estante de skills** com agente de aprendizado que propõe no máximo
  1 skill/dia, sempre com revisão e aprovação do dono antes do uso
  (`docs/skills-bookshelf.md`).
- **Balcão de ordens** com roteamento automático para o agente certo,
  telefones nas mesas e diário registrando cada etapa
  (`docs/order-desk.md`).
- **Fila por agente** (um pedido por vez, em ordem de chegada), barra de
  progresso por etapa real, vigia de ordem parada com luz vermelha no
  telefone do chefe e modo manutenção fail-open (`docs/order-desk.md`,
  `docs/maintenance-mode.md`).
- **Módulos opcionais desligados** por padrão (`docs/optional-modules.md`).

## Instalação guiada (resumo)

Na primeira aplicação do modelo, o assistente pergunta: nome do
assistente, funções da equipe, horários das rotinas, quais módulos ligar
e conecta as fontes de monitoramento **da própria pessoa** — fora deste
repositório. Passo a passo em `docs/installation.md` e perguntas em
`template/setup-questions.md`.

## Privacidade (resumo)

- Repositório **privado por padrão**; tornar público exige aprovação
  separada do dono, depois de revisar `docs/privacy-checklist.md`.
- Nenhum token, dado pessoal, conversa, memória, foto ou captura real
  entra aqui. `.gitignore` e `scripts/privacy-check.js` são as travas.
- `.env.example` contém só nomes de variáveis vazias.
- Ações sensíveis (gastar, apagar, publicar, falar com outras pessoas,
  conectar contas) sempre passam pelo cartão oficial de aprovação da
  plataforma — o escritório nunca substitui isso.

## Estrutura

- `docs/` — documentação de cada parte do escritório.
- `template/` — especificação aplicável e papéis genéricos.
- `config/` e `data/` — exemplos fictícios de configuração e dados.
- `assets/` — artes pixel genéricas de exemplo.
- `scripts/` — sorteio de nomes dos agentes de monitoramento e
  checagem de privacidade.
