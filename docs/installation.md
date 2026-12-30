# Instalação guiada

Na primeira aplicação do modelo, o assistente pergunta (ver
`template/setup-questions.md`):

1. Nome do assistente-chefe.
2. Funções da equipe (quais papéis genéricos ligar e com que nomes).
3. Horários das rotinas (monitoramento diário, lembretes etc.).
4. Quais módulos opcionais ligar (todos começam desligados).
5. Fontes de monitoramento da própria pessoa (uso do plano e espaço),
   conectadas fora deste repositório.

Os nomes dos dois agentes de monitoramento são **sorteados** na
instalação (`scripts/draw-monitor-names.js`), gerando as placas
`[Nome] - Uso` e `[Nome] - Espaço`. Nenhum nome fixo de monitoramento
existe no modelo.

Antes de criar, enviar ou publicar qualquer arquivo, revise
`docs/privacy-checklist.md` e rode `scripts/privacy-check.js`.
