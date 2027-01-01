# Como contribuir

Obrigado pelo interesse! Este repositório é um **modelo genérico**:
toda contribuição precisa continuar genérica, para qualquer pessoa
poder instalar sem herdar dado de outra.

## Regra número um: nenhum dado real

Nunca inclua em issue, pull request, commit ou anexo:

- nome real de pessoa, equipe, empresa ou conta;
- token, senha, chave ou qualquer segredo;
- conversa, memória, documento ou captura de tela real;
- número real de uso de plano, armazenamento ou rotina;
- foto pessoal.

Exemplos são sempre fictícios e rotulados como "exemplo". Se um relato
precisar de exemplo, invente um genérico ("Agente de Exemplo",
"42% (exemplo)").

## Antes de enviar uma mudança

1. Rode a checagem de privacidade e confirme que ela passa limpa:

   ```bash
   node scripts/privacy-check.js
   ```

2. Revise o [`docs/privacy-checklist.md`](docs/privacy-checklist.md)
   item a item.
3. Mantenha os padrões do modelo:
   - módulos opcionais e monitoramentos **desligados** por padrão;
   - nomes de monitoramento **sorteados** na instalação, nunca fixos;
   - fila de aprovação antes de skill nova, publicação, gasto,
     exclusão ou contato com terceiros;
   - ação sensível sempre pelo cartão oficial da plataforma;
   - progresso e status derivados do estado real, nunca inventados.
4. Se a mudança altera comportamento, atualize o documento
   correspondente em `docs/` e registre no `CHANGELOG.md` em
   linguagem simples.

## Issues

Use os modelos de issue do repositório. Descreva o problema ou a ideia
com exemplo fictício; se for sobre a sua instalação, descreva o
comportamento sem colar conversa, captura ou dado pessoal.

## Pull requests

O modelo de pull request traz o checklist de privacidade obrigatório.
Mudança que falhar no `privacy-check` ou trouxer dado real não é
aceita até ser limpa.
