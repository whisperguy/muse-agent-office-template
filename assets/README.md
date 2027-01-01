# Artes do escritório

Aqui entram artes pixel **genéricas** do modelo: salas, móveis, TVs,
estante e personagens fictícios.

Regras:

- Sem fotos pessoais.
- Sem capturas de tela de instalações reais.
- Sem logotipos ou marcas de empresas reais.
- Nomes, números e textos nas imagens são fictícios e rotulados como
  exemplo quando aparecem.

## Catálogo de ilustrações

Todas são SVG originais (texto UTF-8, editáveis em qualquer editor de
texto ou de vetor). Algumas têm animação interna (CSS) e respeitam
`prefers-reduced-motion`. São usadas na galeria do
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

Ao adicionar uma ilustração nova: mantenha tudo fictício, descreva a
imagem no `aria-label`/`<title>` do SVG, registre aqui no catálogo e
rode `node scripts/privacy-check.js` antes de enviar.
