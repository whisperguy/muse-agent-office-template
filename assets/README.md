# Artes do escritório

Aqui entram artes pixel **genéricas** do modelo: salas, móveis, TVs,
estante e personagens fictícios.

Regras:

- Sem fotos pessoais.
- Captura de tela de instalação real só entra **anonimizada pelo
  dono**: nomes dos agentes removidos das plaquinhas, números reais
  e data/hora cobertos (ver `screenshots/`).
- Sem logotipos ou marcas de empresas reais.
- Nomes, números e textos nas imagens são fictícios e rotulados como
  exemplo quando aparecem.

## Catálogo de ilustrações

Todas são SVG originais em **pixel art 16-bit** (estilo RPG,
personagens pocket originais, no mesmo estilo visual do escritório;
grade de 192×120 pixels desenhada pixel a pixel e renderizada com
`shape-rendering="crispEdges"`). São texto UTF-8, editáveis em
qualquer editor de texto ou de vetor. Algumas têm animação interna
(CSS) e respeitam `prefers-reduced-motion`. São usadas na galeria do
[`README.md`](../README.md#veja-o-escritório-em-ação-ilustrações-genéricas).

| Arquivo | O que mostra |
| --- | --- |
| `office-overview.svg` | Visão geral do escritório durante o dia: mesas, telefones, equipe e o gato da casa (personagem fictício). |
| `event-order-phone.svg` | Evento: ordem chega, telefone do chefe toca e ele repassa ao especialista certo. |
| `flow-order-lifecycle.svg` | Fluxo de uma ordem: recebida → aguardando → planejando → trabalhando → conferindo → concluída, com barra por etapa real. |
| `event-approval-queue.svg` | Evento: cartão na fila de aprovação esperando o dono aprovar ou recusar. |
| `event-delivery-box.svg` | Evento: arquivos depositados na caixa de entregas, com selo de novidade. |
| `event-monitoring-tvs.svg` | TVs de monitoramento de uso do plano e espaço livre (números fictícios). |
| `animation-coffee.svg` | Animação: pausa para o café, cafeteira com vapor e onomatopeia. |
| `animation-night-moonlight.svg` | Animação: escritório à noite, luar azul-prateado nas janelas e luz quente interna. |
| `placeholder-office.svg` | Desenho genérico antigo de exemplo, mantido como referência simples de layout. |

Ao adicionar uma ilustração nova: mantenha o estilo pixel art
16-bit do escritório (personagens pocket originais, sem copiar
personagens, cenários ou sprites de jogos existentes), tudo fictício, descreva a
imagem no `aria-label`/`<title>` do SVG, registre aqui no catálogo e
rode `node scripts/privacy-check.js` antes de enviar.

## Prints reais anonimizados (`screenshots/`)

Capturas de tela reais do escritório do dono em funcionamento,
liberadas por ele como referência visual, com os nomes dos agentes
removidos das plaquinhas e números reais e data/hora cobertos. O PNG
vai embutido em base64 dentro de um SVG (texto UTF-8), porque o
envio ao repositório é só de arquivos de texto.

| Arquivo | O que mostra |
| --- | --- |
| `screenshots/screenshot-office-overview.svg` | Visão geral: salas, TVs (números cobertos), mesas, cozinha e balão de confirmação de envio. |
| `screenshots/screenshot-desks-and-kitchen.svg` | Espaço das mesas e cozinha, com balão de conversa. |
| `screenshots/screenshot-kitchen-small-talk.svg` | Bate-papo leve na cozinha, com balões de conversa. |
| `screenshots/screenshot-version-badge.svg` | Balão confirmando o selo de versão estável. |
