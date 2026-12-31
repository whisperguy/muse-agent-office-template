# Changelog do modelo

## Chat ligado ao balcão e refinamentos de uso (genérico)

- **Chat ligado ao balcão de ordens**: o escritório nasce com uma
  conversa dedicada; pedido no chat, com ou sem anexo, cai na fila de
  produção seguindo as regras do escritório (roteamento, fila por
  agente, diário, etapas reais, aprovações, vigia) e o resultado/arquivo
  é entregue na conversa, sem duplicar ordem do balcão
  (`docs/chat-order-desk.md`).
- **Sem piscada**: troca de etapa da ordem e botão de atualizar das TVs
  atualizam só o elemento que mudou, sem remontar a cena nem reiniciar
  animações.
- **Animação do café com cafeteira**: espera em frente à máquina com
  balão de onomatopeia e fumacinha, xícara na mão e só depois ir tomar;
  um por vez na cafeteira, sem empilhar.
- **Vigia que verifica e age a cada 5 minutos**: ordem há ~5 minutos sem
  sinal de trabalho acende a luz vermelha no telefone do chefe, entra no
  diário e aciona o chefe para retomar e avisar o dono.
- **TVs de hora em hora em silêncio**: só os números mudam, sem avisos
  em chats externos; botão manual mantido.

Todos os itens são genéricos: nenhum nome, número, rotina, conversa,
anexo ou dado real de nenhuma instalação faz parte desta atualização.

## Atualização a partir do uso real (genérica)

- Cozinha reorganizada sem móveis empilhados; vasos de planta
  encostados nas paredes; luar azul-prateado nas janelas à noite.
- Fila por agente (FIFO, um por vez, promoção automática), barra de
  progresso por etapa real e vigia de ordem parada com luz vermelha.
- Modo manutenção fail-open, só com obra realmente começada.
- TVs com atualização automática silenciosa em intervalo configurável
  (ex.: de hora em hora) + botão manual.
- Cadeia de aprovação passo a passo, marcador de aprovação sobre o
  agente, roteamento por palavras inteiras e campo de ordem longo com
  contador (sem truncar em silêncio).
- Interface sem tremida: dados sem remontar a cena, históricos
  laterais e limpeza de exibição à meia-noite mantendo os registros.

Todos os itens são genéricos: nenhum nome, número, rotina ou dado real
de nenhuma instalação faz parte desta atualização.
