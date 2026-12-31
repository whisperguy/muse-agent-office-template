# Especificação genérica do escritório

Aplique esta especificação no assistente de quem instalar:

- Escritório virtual em pixel art, visão de cima, salas genéricas:
  sala do assistente-chefe, sala de monitoramento com 2 TVs, balcão de
  ordens, estante de skills, fila de aprovação, telefones nas mesas,
  iluminação por horário, cafezinho, conversas de agentes ociosos e
  gato opcional.
- Equipe com papéis genéricos configuráveis (ver `agent-roles.md`).
- TVs atualizam de hora em hora (intervalo configurável) em silêncio,
  sem avisos externos, + botão manual que não faz a cena piscar;
  mostram apenas dados da própria instalação, conectados fora do
  repositório do modelo.
- O escritório nasce com uma conversa ligada ao balcão de ordens:
  pedido no chat (com ou sem anexo) cai na fila de produção seguindo
  as regras do escritório e o resultado/arquivo volta na conversa
  (ver `docs/chat-order-desk.md`).
- Telefone para ordem nascida fora do balcão da tela: ordem vinda do
  chat toca o telefone do assistente-chefe igual à do balcão (luz e
  ondinhas até ele voltar/sentar e atender, balão de atendimento, depois
  ele liga para o especialista, que atende e responde), com ligação de
  volta ao concluir/cancelar e anti-duplicação (cada ordem/evento toca
  uma vez; atualizar/recarregar não repete; aguardando só toca ao ser
  promovida), sem piscar nem remontar a cena.
- Entrega refinada: quando o pedido gera arquivo, o arquivo é anexado de
  verdade na conversa do escritório; texto de resposta da ordem, sozinho,
  não conta como entrega do arquivo.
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
  dados novos sem remontar a cena (sem tremida — inclusive troca de
  etapa da ordem e botão das TVs), animação do café com cafeteira
  (espera em frente à máquina, balão de onomatopeia, fumacinha, xícara
  na mão e só depois ir tomar; um por vez na cafeteira).
- Vigia de ordem parada verifica **e age** a cada 5 minutos: ordem há
  ~5 minutos sem sinal de trabalho acende a luz vermelha no telefone do
  chefe, entra no diário e aciona o chefe para retomar e avisar o dono.
- Aprovação em cadeia passo a passo para ordens grandes, com escolhas
  travadas antes de delegar e marcador visual sobre o agente responsável.
