# Balcão de ordens

- O dono escreve uma ordem no balcão.
- A ordem é **roteada automaticamente** para o agente certo conforme o
  assunto (regras em `template/agent-roles.md`).
- O telefone da mesa do agente toca (ligação de ida) quando ele recebe
  a ordem.
- Ao concluir, o agente faz a **ligação de retorno** e a resposta fica
  registrada na ordem.
- Cada etapa (recebida, em andamento, concluída, cancelada) entra no
  **diário** do escritório.
- Ordens que envolvem ações sensíveis param na fila de aprovação e no
  cartão oficial antes de executar.
