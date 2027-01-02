# Muse Agent Office Template

Modelo genérico e reutilizável de um escritório virtual em pixel art para
visualizar uma equipe de agentes de IA trabalhando: salas, TVs de
monitoramento, balcão de ordens, fila de aprovação, estante de skills e
diário de atividades.

> Este repositório é um **modelo**. Todos os nomes, números e rotinas aqui
> são fictícios e rotulados como exemplo. Nenhum dado real de nenhuma
> pessoa, conta ou instalação faz parte dele.

![Visão geral genérica do escritório de agentes em pixel art](assets/office-overview.svg)

*Ilustração genérica do modelo em pixel art 16-bit, no mesmo estilo
visual do escritório — personagens pocket originais, arte desenhada
pixel a pixel (não é captura de uma instalação real): salas, mesas
com telefones, TVs, estante e a equipe trabalhando. Mais
imagens de eventos e animações na galeria
[Veja o escritório em ação](#veja-o-escritório-em-ação-ilustrações-genéricas).*

## Sumário

- [Para quem é (e o que este modelo não é)](#para-quem-é-e-o-que-este-modelo-não-é)
- [O que tem no escritório](#o-que-tem-no-escritório)
- [Veja o escritório em ação (ilustrações genéricas)](#veja-o-escritório-em-ação-ilustrações-genéricas)
- [Como instalar (começa pelo seu MUSE)](#como-instalar-começa-pelo-seu-muse)
- [Mapa do repositório](#mapa-do-repositório)
- [Índice da documentação](#índice-da-documentação)
- [Privacidade e segurança](#privacidade-e-segurança)
- [Perguntas frequentes](#perguntas-frequentes)
- [Contribuir](#contribuir)
- [Licença](#licença)

## Para quem é (e o que este modelo não é)

**Para quem é:** para quem usa um assistente de IA (MUSE) e quer
*enxergar* o trabalho dele como uma equipe: quem está fazendo o quê,
o que está esperando aprovação, o que já foi entregue e o que travou —
numa cena pixel art, em vez de uma lista de logs.

**O que este modelo não é:**

- Não é um programa que você baixa e executa sozinho. É uma
  **especificação + documentação** que o seu próprio assistente lê e
  aplica na sua conta, com o seu plano aprovado antes de construir
  qualquer coisa (ver [Como instalar](#como-instalar-começa-pelo-seu-muse)).
- Não contém dados de nenhuma instalação real: nomes, números,
  rotinas e exemplos são fictícios.
- Não substitui as aprovações oficiais da plataforma. Gastar, apagar,
  publicar, falar com outras pessoas ou conectar contas continua
  exigindo o cartão oficial de aprovação — o escritório só organiza
  o pedido, nunca autoriza por conta própria.
- Não liga rotinas escondido: módulos opcionais e monitoramentos
  nascem **desligados** e só ativam com o dono pedindo.

## O que tem no escritório

- **Layout** em salas: sala do assistente-chefe, sala de monitoramento com
  2 TVs, balcão de ordens, estante de skills e fila de aprovação
  (detalhes em [`docs/layout.md`](docs/layout.md)).
- **Agentes** com papéis genéricos e configuráveis
  ([`docs/agents.md`](docs/agents.md)).
- **TVs de monitoramento**: uma de uso do plano (% + data de renovação) e
  outra de espaço livre. Atualizam de hora em hora em silêncio + botão
  **Atualizar TVs** com animação de carregamento, sem frase de status
  na barra e sem piscar a cena. Barra do topo: versão no canto superior
  esquerdo do frame, relógio no canto superior direito. No modelo, só
  números fictícios ([`docs/monitoring-tvs.md`](docs/monitoring-tvs.md),
  [`docs/layout.md`](docs/layout.md)).
- **Fila de aprovação** obrigatória antes de usar skill nova, publicar
  qualquer coisa, gastar, apagar ou falar com outras pessoas
  ([`docs/approval-queue.md`](docs/approval-queue.md)).
- **Estante de skills** com agente de aprendizado que propõe no máximo
  1 skill/dia, sempre com revisão e aprovação do dono antes do uso
  ([`docs/skills-bookshelf.md`](docs/skills-bookshelf.md)).
- **Balcão de ordens** com roteamento automático para o agente certo,
  telefones nas mesas e diário registrando cada etapa
  ([`docs/order-desk.md`](docs/order-desk.md)).
- **Chat ligado ao balcão**: o escritório nasce com uma conversa
  dedicada; pedido no chat (com ou sem anexo) cai na fila de produção
  seguindo as regras do escritório e o resultado volta na conversa
  ([`docs/chat-order-desk.md`](docs/chat-order-desk.md)). Ordem vinda do
  chat toca o telefone do chefe igual à do balcão (ele atende sentado e
  liga para o especialista; ligação de volta ao concluir/cancelar; cada
  ordem toca uma única vez).
- **Caixa de entregas 📦**: arquivo gerado por uma ordem é depositado
  pela equipe, antes de concluir, numa caixa dentro do próprio
  escritório (botão com selo de entregas novas, hoje + histórico,
  prévia/player, 👁 Ver grande em tela cheia no próprio escritório,
  Baixar forçado com nome certo e aviso se falhar, excluir) — o dono não
  caça arquivo na galeria nem depende de anexo no chat, e resposta só em
  texto não conta como entrega do arquivo
  ([`docs/delivery-box.md`](docs/delivery-box.md)).
- **Fila por agente** (um pedido por vez, em ordem de chegada), barra de
  progresso por etapa real sem piscada nas trocas de etapa, vigia que
  verifica e age a cada 5 minutos com luz vermelha no telefone do chefe,
  animação do café com cafeteira e modo manutenção fail-open
  ([`docs/order-desk.md`](docs/order-desk.md),
  [`docs/layout.md`](docs/layout.md),
  [`docs/maintenance-mode.md`](docs/maintenance-mode.md)).
- **Iluminação noturna** com luar azul-prateado visível de verdade nas
  janelas e luz quente interna que não apaga os feixes da lua — sem
  luminárias de chão ([`docs/layout.md`](docs/layout.md)).
- **Fila de atenção ⚠️**: botão lateral com selo listando por urgência
  aprovações, perguntas travando ordem, ordens paradas e falhas —
  derivado do estado real, resolvido some sozinho, vazia mostra "tudo
  certo por aqui"; e **plaquinha de ação atual na mesa** só com passo
  real registrado no diário, nunca inventada
  ([`docs/attention-queue.md`](docs/attention-queue.md)).
- **Elevador com ascensorista e sistema de andares (v1.1-beta)**: na
  parede lateral, silhueta mínima (vão escuro, fresta dourada de luz,
  luzinha do painel e andar projetado como luz no chão), NPC
  ascensorista de plantão e menu de andares ao clicar nele ou na
  silhueta. Pedir andar novo cai na fila de aprovação — nada é
  construído antes de o dono aprovar
  ([`docs/elevator-and-floors.md`](docs/elevator-and-floors.md)).
- **Módulos opcionais desligados** por padrão
  ([`docs/optional-modules.md`](docs/optional-modules.md)).

## Versões

- **v1.0 (estável)** — o escritório completo de um andar só: salas,
  TVs, balcão, fila por agente, caixa de entregas, fila de atenção,
  iluminação noturna e barra do topo com versão/relógio. É a versão
  marcada como estável, rodando bem em PC e celular.
- **v1.1-beta** — tudo da v1.0 **mais o elevador**: silhueta mínima na
  parede lateral, NPC ascensorista, menu de andares e a mecânica de
  pedir um novo andar (descrição do dono → fila de aprovação → obra
  só depois de aprovado). Beta porque a expansão por andares ainda
  está amadurecendo; o térreo funciona igual ao da v1.0.

Quem instala escolhe a versão: a v1.1-beta já nasce com o elevador; a
v1.0 é só o térreo e pode adotar o elevador depois, por lista de
diferenças aprovada. As versões ficam marcadas nas
**tags/releases** deste repositório (`v1.0` e `v1.1-beta`).

## Veja o escritório em ação (ilustrações genéricas)

As imagens abaixo são **ilustrações originais em pixel art 16-bit**
(estilo RPG, personagens pocket, algumas animadas), no mesmo estilo
de arte do escritório, em SVG editável e desenhadas só com
personagens, números e textos fictícios —
**não são capturas de tela de nenhuma instalação real**, seguindo a
regra de privacidade deste modelo (ver
[`assets/README.md`](assets/README.md)). Se uma animação não rodar na
prévia, abra o arquivo `.svg` direto.

| Evento | O que acontece |
| --- | --- |
| ![Telefone tocando e ordem repassada ao especialista](assets/event-order-phone.svg) | **Chegou uma ordem 📞** — o telefone do chefe toca, ele atende e repassa para o especialista certo pelo assunto. Cada agente executa **um pedido por vez**, em ordem de chegada; quem espera fica visível na fila. |
| ![Fluxo de uma ordem do recebimento à conclusão](assets/flow-order-lifecycle.svg) | **Vida de uma ordem** — recebida → aguardando → planejando → trabalhando → conferindo → concluída. A barra de progresso anda **só por etapa real**, nunca por relógio, e uma vigia confere o diário a cada 5 minutos. |
| ![Cartão de aprovação aguardando decisão do dono](assets/event-approval-queue.svg) | **Fila de aprovação ⚠️** — skill nova, gasto, publicação ou mensagem para outra pessoa param aqui e esperam o dono aprovar ou recusar. Nada sensível acontece sem autorização. |
| ![Caixa de entregas com arquivos e selo de novidade](assets/event-delivery-box.svg) | **Caixa de entregas 📦** — arquivo gerado por uma ordem é depositado na caixa (com selo de novidade) antes de concluir, para abrir e baixar direto no escritório, sem caçar anexo em conversa. |
| ![Duas TVs de monitoramento com números fictícios](assets/event-monitoring-tvs.svg) | **TVs de monitoramento 📺** — uso do plano e espaço livre sempre à vista, com atualização silenciosa e botão manual. No modelo, só números fictícios de exemplo. |
| ![Animação da pausa para o café](assets/animation-coffee.svg) | **Pausa pro café ☕ (animação)** — de vez em quando alguém vai à cozinha: cafeteira trabalhando com vaporzinho e onomatopeia ("glub... glub..."), sem travar o trabalho de ninguém. |
| ![Escritório à noite com luar nas janelas](assets/animation-night-moonlight.svg) | **Noite no escritório 🌙 (animação)** — feixes de luar azul-prateado entram pelas janelas e a luz quente interna clareia as mesas sem apagar a lua. |

### Prints reais do escritório funcionando (anonimizados)

Além das ilustrações, o dono do modelo liberou capturas de tela reais
do escritório em funcionamento como referência visual — **com os
nomes dos agentes removidos das plaquinhas** e números reais e
data/hora cobertos antes de publicar. É assim que uma instalação de
verdade se parece:

| Print | O que mostra |
| --- | --- |
| ![Print anonimizado: visão geral do escritório funcionando](assets/screenshots/screenshot-office-overview.svg) | **Visão geral** — salas dos especialistas, TVs de monitoramento (números cobertos), espaço das mesas, cozinha e balão de confirmação de envio. Plaquinhas em branco: nomes removidos. |
| ![Print anonimizado: mesas e cozinha](assets/screenshots/screenshot-desks-and-kitchen.svg) | **Mesas e cozinha** — agentes nas mesas do espaço aberto e o movimento na cozinha, com balão de conversa. |
| ![Print anonimizado: conversa na cozinha](assets/screenshots/screenshot-kitchen-small-talk.svg) | **Bate-papo na cozinha ☕** — balões de conversa leve entre agentes durante a pausa. |
| ![Print anonimizado: selo de versão conferido](assets/screenshots/screenshot-version-badge.svg) | **Selo de versão** — balão confirmando a versão estável marcada no escritório. |

## Como instalar (começa pelo seu MUSE)

A instalação **não** é um script que roda sozinho: ela começa quando
você pede ao **seu próprio MUSE** para procurar/ver este repositório e
começar o processo a partir dele. O repositório é só a referência —
**quem manda é você**, dono daquele MUSE. Se algo do modelo conflitar
com o que você pedir, vale o seu pedido (e o assistente deve avisar do
conflito, não obedecer ao repositório em silêncio).

### Texto pronto para copiar e colar no seu MUSE

```text
MUSE, quero instalar um escritório virtual de agentes a partir de um
modelo. O modelo está neste repositório: [cole aqui o link do
repositório muse-agent-office-template]

Procure/abra esse repositório, leia o README e docs/installation.md e
comece o processo de instalação a partir dele. Antes de criar qualquer
coisa: (1) faça o inventário do que já existe na minha conta — nome do
assistente, conversas, rotinas, monitoramentos e skills — sem duplicar
nem sobrescrever nada; (2) me apresente o plano de instalação para eu
aprovar, dizendo o que será criado, o que será reaproveitado, o que
fica desligado e o consumo estimado. Só construa depois que eu aprovar
o plano. O repositório é referência; quem manda sou eu.
```

### O fluxo, em resumo (detalhe em `docs/installation.md`)

0. **Descoberta pelo repositório** — você mostra o modelo ao seu MUSE
   com o texto acima; nada é criado nessa etapa.
1. **Inventário** do que já existe na conta (nome do assistente,
   conversas, rotinas, monitoramentos, skills), sem duplicar nem
   sobrescrever.
2. **Plano de instalação aprovado antes de construir** — o que cria,
   o que reaproveita, o que fica desligado e o consumo estimado.
3. **Perguntas mínimas com padrão inteligente** — só o que não dá para
   descobrir sozinho (`template/setup-questions.md`); os nomes dos
   monitores continuam **sorteados** na instalação.
4. **Instalação em etapas, com estado gravado e retomada sem
   duplicar**: núcleo → conversa + telefones + fila → caixa de
   entregas + atenção + plaquinha → TVs nas fontes reais → rotinas e
   vigia **só se aprovados**.
5. **Teste de aceitação por etapa**, incluindo gerar um arquivo,
   depositar na caixa de entregas e abrir/baixar no PC e no celular.
6. **Entrega** com versão registrada em manifesto, rotinas ativas,
   consumo estimado e como desligar cada módulo.
7. **Atualizações futuras por lista de diferenças**, só com aprovação,
   preservando nomes, equipe e dados já existentes.

As fontes de monitoramento são as **da própria pessoa**, conectadas
fora deste repositório, e o escritório nasce com a conversa ligada ao
balcão de ordens ([`docs/chat-order-desk.md`](docs/chat-order-desk.md)).

## Mapa do repositório

| Pasta / arquivo | O que é |
| --- | --- |
| `README.md` | Esta apresentação: o que é, como instalar, mapa e FAQ. |
| `CHANGELOG.md` | Histórico de mudanças do modelo, em linguagem simples. |
| `LICENSE.md` | Licença de uso (ver [Licença](#licença)). |
| `CONTRIBUTING.md` | Como sugerir melhoria sem vazar dado pessoal. |
| `docs/` | Documentação de cada parte do escritório — comece por [`docs/README.md`](docs/README.md). |
| `template/` | Especificação aplicável na instalação e papéis genéricos dos agentes. |
| `config/` | Exemplos fictícios de configuração (módulos, monitoramento, escritório). |
| `data/` | Dados fictícios de exemplo (agentes, ordens, diário, decisões, skills, monitoramento). |
| `assets/` | Ilustrações SVG genéricas (eventos, animações e fluxo) usadas na galeria acima — catálogo em [`assets/README.md`](assets/README.md). |
| `scripts/` | Sorteio de nomes dos agentes de monitoramento e checagem de privacidade. |
| `.env.example` | Só **nomes** de variáveis, sempre vazias. Nunca valores reais. |
| `.gitignore` | Travas contra segredo, histórico, memória e foto pessoal entrarem no repo. |
| `.github/` | Modelos de issue e de pull request, com checklist de privacidade. |

## Índice da documentação

A lista completa, agrupada por assunto, está em
[`docs/README.md`](docs/README.md). Os atalhos mais usados:

- **Instalar:** [`docs/installation.md`](docs/installation.md) ·
  [`template/setup-questions.md`](template/setup-questions.md) ·
  [`template/office-spec.md`](template/office-spec.md)
- **Trabalhar no escritório:** [`docs/order-desk.md`](docs/order-desk.md) ·
  [`docs/chat-order-desk.md`](docs/chat-order-desk.md) ·
  [`docs/delivery-box.md`](docs/delivery-box.md) ·
  [`docs/attention-queue.md`](docs/attention-queue.md) ·
  [`docs/approval-queue.md`](docs/approval-queue.md)
- **Equipe e ambiente:** [`docs/agents.md`](docs/agents.md) ·
  [`docs/layout.md`](docs/layout.md) ·
  [`docs/monitoring-tvs.md`](docs/monitoring-tvs.md) ·
  [`docs/elevator-and-floors.md`](docs/elevator-and-floors.md) ·
  [`docs/skills-bookshelf.md`](docs/skills-bookshelf.md) ·
  [`docs/maintenance-mode.md`](docs/maintenance-mode.md) ·
  [`docs/optional-modules.md`](docs/optional-modules.md)
- **Privacidade e segurança:** [`docs/privacy-checklist.md`](docs/privacy-checklist.md) ·
  [`docs/security.md`](docs/security.md)

## Privacidade e segurança

- Este modelo só contém material **genérico e fictício**. A instalação
  de cada pessoa nasce **privada**; tornar qualquer cópia pública exige
  aprovação separada do dono, depois de revisar
  [`docs/privacy-checklist.md`](docs/privacy-checklist.md).
- Nenhum token, dado pessoal, conversa, memória ou foto entra aqui.
  Captura de tela só entra anonimizada pelo dono (nomes removidos,
  números reais e data/hora cobertos), como os prints de referência
  da galeria acima. `.gitignore` e `scripts/privacy-check.js` são as travas —
  rode `node scripts/privacy-check.js` antes de enviar qualquer mudança.
- `.env.example` contém só nomes de variáveis vazias.
- Ações sensíveis (gastar, apagar, publicar, falar com outras pessoas,
  conectar contas) sempre passam pelo cartão oficial de aprovação da
  plataforma — o escritório nunca substitui isso.
- Ao abrir issue ou pull request, **nunca cole** token, conversa,
  captura de tela real ou dado pessoal (ver `CONTRIBUTING.md`).

## Perguntas frequentes

**Preciso saber programar para instalar?**
Não. Você cola o texto pronto no seu MUSE e ele conduz o processo:
inventário, plano para você aprovar e instalação em etapas com teste
em cada uma.

**O escritório vem com rotinas ligadas gastando meu plano?**
Não. Módulos opcionais, monitoramentos e vigia nascem desligados; o
plano de instalação diz o que fica desligado e o consumo estimado
antes de você aprovar.

**Os nomes dos agentes são fixos?**
Não. Papéis são genéricos e configuráveis; os nomes dos agentes de
monitoramento são **sorteados** a cada instalação
(`scripts/draw-monitor-names.js`), para nenhuma instalação nascer com
nome de outra pessoa.

**E se eu já tiver conversas, rotinas e skills na conta?**
O inventário (etapa 1) levanta o que já existe para reaproveitar sem
duplicar nem sobrescrever. Nada é criado antes do plano aprovado.

**Posso mudar layout, equipe e regras depois?**
Pode — quem manda é você. Atualizações do modelo chegam por lista de
diferenças e só entram com a sua aprovação, preservando nomes, equipe
e dados.

**Onde fica o arquivo que uma ordem gera?**
Na caixa de entregas 📦 dentro do próprio escritório, depositado pela
equipe antes de concluir a ordem — sem caçar na galeria nem depender
de anexo no chat ([`docs/delivery-box.md`](docs/delivery-box.md)).

## Contribuir

Sugestões e correções são bem-vindas seguindo
[`CONTRIBUTING.md`](CONTRIBUTING.md): nada de dado real, checklist de
privacidade e `node scripts/privacy-check.js` limpo em toda mudança.

## Licença

Este modelo é publicado sob a **licença MIT** — ver
[`LICENSE.md`](LICENSE.md). Qualquer pessoa pode usar, copiar e
modificar, mantendo o aviso de copyright e o texto da licença.
