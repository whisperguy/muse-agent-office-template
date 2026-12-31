# Chat ligado ao balcão de ordens

Regra de nascimento do escritório: ao aplicar este modelo, o escritório
**já nasce com uma conversa ligada ao balcão de ordens** — uma conversa
dedicada do escritório, criada junto com ele na instalação, não um passo
manual posterior.

## Como funciona

- Pedido feito **na conversa do escritório** (só texto ou com anexo) é
  registrado como ordem no balcão e cai na **fila de produção**, seguindo
  todas as regras do escritório: roteamento para o especialista certo,
  fila por agente (um por vez, ordem de chegada, promoção automática),
  telefones, diário, barra de progresso por etapa real, vigia de ordem
  parada, fila de aprovação e modo manutenção quando for obra no próprio
  escritório.
- O chat **não é um atalho** que pula a fila: conversa e balcão são duas
  portas para a mesma fila. Pedido que já entrou pelo balcão não é
  duplicado pelo chat, e vice-versa.
- **Anexos** (imagem, documento, arquivo) acompanham a ordem até o
  especialista responsável. Anexo pessoal nunca é copiado para o
  repositório do modelo nem publicado; vale o checklist de privacidade.
- **Telefone igual ao do balcão**: ordem nascida na conversa (fora do
  balcão da tela) toca o telefone do assistente-chefe do mesmo jeito que
  ordem do balcão — telefone tocando com luz e ondinhas até o chefe
  voltar/sentar e atender, balão de atendimento, depois ele liga para o
  especialista responsável, que atende e responde. Um registro no diário
  dizendo que a ordem chegou **não** substitui o toque na cena.
- **Ligação de volta** ao concluir ou cancelar também dispara para ordem
  vinda do chat, sem piscar nem remontar a cena.
- **Anti-duplicação**: cada ordem/evento toca uma única vez. Atualização
  de dados, nova leitura do painel ou recarregar a tela não repetem o
  toque; a mesma ordem registrada pelo chat não é duplicada pelo balcão
  (e vice-versa). Ordem aguardando na fila do especialista não toca até
  ser promovida — ao promover, o telefone toca como ordem nova.
- Ao terminar, o **resultado é entregue na mesma conversa** — resposta e,
  quando houver, o arquivo gerado — e também fica registrado na ordem,
  destacado no painel, com a ligação de retorno do especialista.
- **Arquivo gerado é anexado de verdade**: quando o pedido gera arquivo
  (imagem, documento ou outro), a entrega exige o arquivo anexado na
  conversa do escritório. Texto de resposta na ordem/painel, sozinho,
  **não conta como entrega** do arquivo. Se o anexo falhar, não afirmar
  que entregou: tentar de novo ou avisar o dono do problema, e só marcar
  como entregue depois do anexo confirmado na conversa.
- Se o resultado precisar de autorização do dono, o item entra na fila de
  aprovação do painel e a conversa avisa que espera a decisão; ação
  sensível continua exigindo o cartão oficial de aprovação.
- Toda modificação aplicada no escritório é avisada nessa conversa,
  venha o pedido do chat ou do balcão.
- Se a conversa ligada for apagada ou perdida, a instalação recria e
  religa uma conversa ao balcão antes de aceitar novos pedidos pelo chat;
  as ordens já registradas não se perdem.

## Na instalação

1. Criar o escritório a partir do modelo.
2. Criar a conversa dedicada do escritório e ligá-la ao balcão de ordens
   (nome genérico definido pelo dono na instalação).
3. Testar com um pedido fictício pelo chat e conferir: ordem na fila,
   telefone do chefe tocando e sendo atendido sentado, ligação dele para
   o especialista (que atende e responde), diário, etapa real, ligação de
   volta ao concluir/cancelar e entrega do resultado na conversa.
4. Testar com um pedido fictício que gere arquivo e conferir o arquivo
   **anexado de verdade** na conversa — resposta só em texto não basta.
