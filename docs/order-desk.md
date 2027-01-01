# Balcão de ordens

- O dono escreve uma ordem no balcão **ou na conversa ligada ao balcão**
  (ver `chat-order-desk.md`): pedido no chat, com ou sem anexo, cai na
  mesma fila de produção, sem duplicar ordem que já entrou pelo balcão,
  o resultado volta na conversa e arquivo gerado vai para a caixa de
  entregas 📦.
- No balcão, o campo é longo (ex.: até 8.000
  caracteres, com contador visível, quebras de linha preservadas e
  aviso ao passar do limite — nunca truncar em silêncio).
- A ordem é **roteada automaticamente** para o agente certo conforme o
  assunto (regras em `template/agent-roles.md`). O roteamento casa
  **palavras inteiras**, nunca trechos dentro de outras palavras;
  siglas só contam em maiúsculas ou em frases claras. Assunto genérico
  ou sem correspondência fica com o assistente-chefe, que decide ou
  repassa registrando no diário — nunca cai num especialista por padrão.
- **Telefone toca para toda ordem, venha de onde vier**: ordem do balcão
  da tela e ordem nascida fora dele (conversa ligada ao balcão ou outra
  porta registrada) tocam o telefone do assistente-chefe do mesmo jeito
  — luz e ondinhas até ele voltar/sentar e atender, balão de atendimento,
  e depois ele liga para o especialista responsável, que atende e
  responde. Registrar no diário que a ordem chegou não substitui o toque.
- O telefone da mesa do agente toca (ligação de ida) quando ele recebe
  a ordem; telefone tocando com o dono da mesa ausente continua tocando
  até ele voltar, sentar e atender.
- Ao concluir **ou cancelar**, o agente faz a **ligação de retorno** e a
  resposta fica registrada na ordem, destacada no painel — vale também
  para ordem vinda do chat.
- **Anti-duplicação do toque**: cada ordem/evento toca uma única vez;
  atualizar dados, reler o painel ou recarregar a tela não repetem o
  toque, e a mesma ordem não entra duas vezes por portas diferentes.
  Ordem aguardando na fila não toca até ser promovida; promovida, toca
  como ordem nova. Nada disso pisca nem remonta a cena.
- **Entrega com arquivo**: quando a ordem gera arquivo, a equipe o
  deposita na **caixa de entregas 📦** do escritório antes de concluir
  (título curto, nome original, agente, ordem de origem, arquivo até
  ~10 MB) e a resposta aponta para a caixa; texto de resposta sozinho
  não conta como entrega, e depósito falhado vira referência
  indisponível avisada, nunca entrega fingida (ver `delivery-box.md`).
- Cada etapa entra no **diário** do escritório.

## Fila por agente

- Cada especialista executa **um pedido por vez, em ordem de chegada**.
  Os próximos ficam visíveis como "aguardando" com posição na fila, sem
  começar trabalho em segundo plano nem tocar o telefone.
- Ao concluir ou cancelar, o próximo da fila é **promovido
  automaticamente** (o telefone toca de novo). Especialistas diferentes
  trabalham em paralelo.
- Repasse para outro especialista só se ele estiver livre e o assunto
  combinar com ele, registrando no diário e avisando o dono — nunca
  repasse silencioso. Repassar para quem está ocupado entra na fila dele.

## Barra de progresso por etapa real

- Etapas: recebida/aguardando → planejando → trabalhando → conferindo →
  concluída (cancelada em estado próprio).
- A barra anda **só por etapa real, nunca por relógio**: planejando ao
  começar, trabalhando quando o trabalho estiver rodando de verdade,
  conferindo ao revisar/testar, concluída só ao terminar.
- **Troca de etapa sem piscada**: mudar a etapa atualiza só a barra e o
  painel da ordem — nunca remonta a cena, reinicia animações nem move
  personagens de lugar. O mesmo vale para qualquer atualização de dados
  (ordens, diário, TVs): entra por cima do estado atual, sem tremida.

## Vigia de ordem parada

- Uma vigia leve **verifica e age a cada 5 minutos**: em cada rodada ela
  confere as ordens em andamento e, se uma estiver há ~5 minutos sem
  sinal de trabalho (registro no diário ou progresso real), age na hora —
  marca a ordem como parada, acende a **luz vermelha piscando no
  telefone do chefe**, registra no diário e aciona o chefe para retomar
  a ordem e avisar o dono. Não é só um aviso passivo. A luz apaga quando
  a ordem destrava, conclui ou é cancelada. Sem ordem ativa, a vigia
  não consome plano.
- O status exibido de cada agente é **derivado** da fila, das aprovações
  e da manutenção — nunca texto manual que fica preso desatualizado.
- Ordens que envolvem ações sensíveis param na fila de aprovação e no
  cartão oficial antes de executar.
- Toda modificação aplicada no escritório é avisada ao dono na conversa
  do escritório, venha o pedido de onde vier.

## Fila de atenção e ação atual

- Botão **⚠️ ATENÇÃO** (padrão dos botões laterais, selo de quantidade)
  abre janela por urgência com aprovações pendentes, perguntas travando
  ordem, ordens paradas e falhas registradas — tudo derivado do estado
  real, sem inventar itens; clicar leva à decisão/agente, resolvido sai
  sozinho, vazia mostra "tudo certo por aqui"
  (ver `attention-queue.md`).
- **Plaquinha de ação atual na mesa** só quando há passo real
  registrado no diário da ordem em andamento (ícone + passo; arquivo
  como folhinha). Ocioso: nenhuma plaquinha. Terminou: some. Nunca
  inventar ação; troca sem piscar nem remontar a cena.
