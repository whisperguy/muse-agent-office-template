# Balcão de ordens

- O dono escreve uma ordem no balcão (campo longo, ex.: até 8.000
  caracteres, com contador visível, quebras de linha preservadas e
  aviso ao passar do limite — nunca truncar em silêncio).
- A ordem é **roteada automaticamente** para o agente certo conforme o
  assunto (regras em `template/agent-roles.md`). O roteamento casa
  **palavras inteiras**, nunca trechos dentro de outras palavras;
  siglas só contam em maiúsculas ou em frases claras. Assunto genérico
  ou sem correspondência fica com o assistente-chefe, que decide ou
  repassa registrando no diário — nunca cai num especialista por padrão.
- O telefone da mesa do agente toca (ligação de ida) quando ele recebe
  a ordem; telefone tocando com o dono da mesa ausente continua tocando
  até ele voltar, sentar e atender.
- Ao concluir, o agente faz a **ligação de retorno** e a resposta fica
  registrada na ordem, destacada no painel.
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

## Vigia de ordem parada

- Uma vigia leve verifica a cada poucos minutos (ex.: 5) as ordens em
  andamento. Ordem há ~15 minutos sem sinal de trabalho (registro no
  diário ou progresso real) é marcada como parada: **luz vermelha
  piscando no telefone do chefe**, registro no diário e retomada pelo
  chefe avisando o dono. A luz apaga quando a ordem destrava, conclui
  ou é cancelada. Sem ordem ativa, a vigia não consome plano.
- O status exibido de cada agente é **derivado** da fila, das aprovações
  e da manutenção — nunca texto manual que fica preso desatualizado.
- Ordens que envolvem ações sensíveis param na fila de aprovação e no
  cartão oficial antes de executar.
- Toda modificação aplicada no escritório é avisada ao dono na conversa
  do escritório, venha o pedido de onde vier.
