# Instalação guiada

Na primeira aplicação do modelo, o assistente pergunta (ver
`template/setup-questions.md`):

1. Nome do assistente-chefe.
2. Funções da equipe (quais papéis genéricos ligar e com que nomes).
3. Horários das rotinas (monitoramento diário, lembretes etc.).
4. Quais módulos opcionais ligar (todos começam desligados).
5. Fontes de monitoramento da própria pessoa (uso do plano e espaço),
   conectadas fora deste repositório.

O escritório **nasce com uma conversa ligada ao balcão de ordens**
(criada na instalação, ver `docs/chat-order-desk.md`): pedidos feitos
nessa conversa, com ou sem anexo, caem na fila de produção seguindo as
regras do escritório e o resultado volta na conversa; arquivo gerado é
depositado na **caixa de entregas 📦** do escritório (ver
`docs/delivery-box.md`). Ordem vinda do chat toca o telefone do chefe
igual à do balcão (atende sentado, liga para o especialista, ligação de
volta ao concluir/cancelar, sem toque duplicado ao atualizar/recarregar).
Testar esse caminho com um pedido fictício — inclusive um que gere
arquivo, conferindo o depósito e o abrir/baixar na caixa — antes de
considerar a instalação pronta.

Os nomes dos dois agentes de monitoramento são **sorteados** na
instalação (`scripts/draw-monitor-names.js`), gerando as placas
`[Nome] - Uso` e `[Nome] - Espaço`. Nenhum nome fixo de monitoramento
existe no modelo.

Antes de criar, enviar ou publicar qualquer arquivo, revise
`docs/privacy-checklist.md` e rode `scripts/privacy-check.js`.
