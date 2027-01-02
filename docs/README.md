# Documentação do escritório — índice

Cada documento explica **uma parte** do escritório: o que ela faz, como
se comporta e quais regras não podem ser quebradas na instalação.
Todos os nomes e números são fictícios.

## Começar

| Documento | Assunto |
| --- | --- |
| [`installation.md`](installation.md) | Fluxo completo de instalação: descoberta pelo repositório, inventário, plano aprovado, etapas com retomada, testes e atualizações. |
| [`../template/setup-questions.md`](../template/setup-questions.md) | Perguntas mínimas da instalação, com padrão inteligente. |
| [`../template/office-spec.md`](../template/office-spec.md) | Especificação genérica que o assistente aplica ao construir o escritório. |

## Trabalhar no escritório

| Documento | Assunto |
| --- | --- |
| [`order-desk.md`](order-desk.md) | Balcão de ordens: roteamento, telefones, fila por agente, progresso por etapa real e vigia de ordem parada. |
| [`chat-order-desk.md`](chat-order-desk.md) | Conversa ligada ao balcão: pedido no chat vira ordem na mesma fila. |
| [`delivery-box.md`](delivery-box.md) | Caixa de entregas 📦: arquivo da ordem depositado no escritório, com prévia, Ver grande e Baixar. |
| [`attention-queue.md`](attention-queue.md) | Fila de atenção ⚠️ e plaquinha de ação atual na mesa. |
| [`approval-queue.md`](approval-queue.md) | Fila de aprovação: o que nunca executa sem o dono decidir. |
| [`maintenance-mode.md`](maintenance-mode.md) | Placa de manutenção fail-open durante obra no próprio escritório. |

## Equipe e ambiente

| Documento | Assunto |
| --- | --- |
| [`agents.md`](agents.md) | Papéis genéricos da equipe e como configurar. |
| [`layout.md`](layout.md) | Salas, móveis, iluminação diurna/noturna e animações. |
| [`elevator-and-floors.md`](elevator-and-floors.md) | Elevador (silhueta mínima), ascensorista, menu de andares e mecânica de novo andar com aprovação (v1.1-beta). |
| [`monitoring-tvs.md`](monitoring-tvs.md) | TVs de uso do plano e de espaço livre. |
| [`skills-bookshelf.md`](skills-bookshelf.md) | Estante de skills e agente de aprendizado (máx. 1 proposta/dia, com aprovação). |
| [`optional-modules.md`](optional-modules.md) | Módulos opcionais, todos desligados por padrão. |

## Privacidade e segurança

| Documento | Assunto |
| --- | --- |
| [`privacy-checklist.md`](privacy-checklist.md) | Checklist obrigatório antes de criar, enviar ou publicar qualquer arquivo. |
| [`security.md`](security.md) | Padrões seguros do modelo: privado por padrão, nenhum segredo, aprovação oficial. |

## Papéis e regras do modelo (`template/`)

| Documento | Assunto |
| --- | --- |
| [`../template/agent-roles.md`](../template/agent-roles.md) | Papéis genéricos e roteamento de ordens por assunto. |
| [`../template/approval-rules.md`](../template/approval-rules.md) | Regras da fila de aprovação. |
| [`../template/learning-agent.md`](../template/learning-agent.md) | Agente de aprendizado / skills. |
| [`../template/monitor-usage-agent.md`](../template/monitor-usage-agent.md) | Agente de monitoramento de uso (nome sorteado). |
| [`../template/monitor-storage-agent.md`](../template/monitor-storage-agent.md) | Agente de monitoramento de espaço (nome sorteado). |
