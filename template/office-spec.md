# Especificação genérica do escritório

Aplique esta especificação no assistente de quem instalar:

- Escritório virtual em pixel art, visão de cima, salas genéricas:
  sala do assistente-chefe, sala de monitoramento com 2 TVs, balcão de
  ordens, estante de skills, fila de aprovação, telefones nas mesas,
  iluminação por horário, cafezinho, conversas de agentes ociosos e
  gato opcional.
- Equipe com papéis genéricos configuráveis (ver `agent-roles.md`).
- TVs atualizam no intervalo configurado (ex.: de hora em hora, em
  silêncio, sem avisos externos) + botão manual; mostram apenas dados da própria
  instalação, conectados fora do repositório do modelo.
- Fila de aprovação obrigatória para skill nova, publicação, gasto,
  exclusão e contato com outras pessoas; sensível sempre pelo cartão
  oficial.
- Diário registrando ordens, decisões e desfechos.
- Nenhum dado real de outra instalação pode ser copiado para cá.
- Fila por agente (um pedido por vez, aguardando visível, promoção
  automática), barra de progresso por etapa real (nunca por relógio),
  vigia de ordem parada com luz vermelha no telefone do chefe, status
  dos agentes derivado da fila e modo manutenção fail-open ligado só
  com obra realmente começada (ver `docs/order-desk.md` e
  `docs/maintenance-mode.md`).
- Layout: cozinha sem móveis empilhados, vasos encostados nas paredes,
  luar azul-prateado fraco nas janelas à noite com luz interna quente,
  dados novos sem remontar a cena (sem tremida).
- Aprovação em cadeia passo a passo para ordens grandes, com escolhas
  travadas antes de delegar e marcador visual sobre o agente responsável.
