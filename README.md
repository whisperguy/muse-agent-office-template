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
  outra de espaço livre. Atualizam de hora em hora em silêncio + botão
  manual sem piscar a cena. No modelo, só números fictícios
  (`docs/monitoring-tvs.md`).
- **Fila de aprovação** obrigatória antes de usar skill nova, publicar
  qualquer coisa, gastar, apagar ou falar com outras pessoas
  (`docs/approval-queue.md`).
- **Estante de skills** com agente de aprendizado que propõe no máximo
  1 skill/dia, sempre com revisão e aprovação do dono antes do uso
  (`docs/skills-bookshelf.md`).
- **Balcão de ordens** com roteamento automático para o agente certo,
  telefones nas mesas e diário registrando cada etapa
  (`docs/order-desk.md`).
- **Chat ligado ao balcão**: o escritório nasce com uma conversa
  dedicada; pedido no chat (com ou sem anexo) cai na fila de produção
  seguindo as regras do escritório e o resultado volta na conversa
  (`docs/chat-order-desk.md`). Ordem vinda do chat toca o
  telefone do chefe igual à do balcão (ele atende sentado e liga para o
  especialista; ligação de volta ao concluir/cancelar; cada ordem toca
  uma única vez).
- **Caixa de entregas 📦**: arquivo gerado por uma ordem é depositado
  pela equipe, antes de concluir, numa caixa dentro do próprio
  escritório (botão com selo de entregas novas, hoje + histórico,
  prévia/player, 👁 Ver grande em tela cheia no próprio escritório, Baixar forçado com nome certo e aviso se falhar, excluir) — o dono não caça arquivo na
  galeria nem depende de anexo no chat, e resposta só em texto não
  conta como entrega do arquivo (`docs/delivery-box.md`).
- **Fila por agente** (um pedido por vez, em ordem de chegada), barra de
  progresso por etapa real sem piscada nas trocas de etapa, vigia que
  verifica e age a cada 5 minutos com luz vermelha no telefone do chefe,
  animação do café com cafeteira e modo manutenção fail-open
  (`docs/order-desk.md`, `docs/layout.md`, `docs/maintenance-mode.md`).
- **Iluminação noturna** com luar azul-prateado visível de verdade nas
  janelas e luz quente interna que não apaga os feixes da lua — sem
  luminárias de chão (`docs/layout.md`).
- **Fila de atenção ⚠️**: botão lateral com selo listando por urgência
  aprovações, perguntas travando ordem, ordens paradas e falhas —
  derivado do estado real, resolvido some sozinho, vazia mostra "tudo
  certo por aqui"; e **plaquinha de ação atual na mesa** só com passo
  real registrado no diário, nunca inventada (`docs/attention-queue.md`).
- **Módulos opcionais desligados** por padrão (`docs/optional-modules.md`).

## Instalação guiada (resumo)

Na primeira aplicação do modelo, o assistente pergunta: nome do
assistente, funções da equipe, horários das rotinas, quais módulos ligar
e conecta as fontes de monitoramento **da própria pessoa** — fora deste
repositório. O escritório já nasce com a conversa ligada ao balcão de
ordens (`docs/chat-order-desk.md`). Passo a passo em
`docs/installation.md` e perguntas em `template/setup-questions.md`.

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
