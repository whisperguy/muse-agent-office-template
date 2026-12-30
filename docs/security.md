# Segurança

Padrões seguros do modelo:

- **Privado por padrão** — o repositório nasce privado; tornar público
  exige aprovação separada do dono.
- **Nenhum segredo no código** — tokens e dados pessoais nunca entram em
  arquivos; `.gitignore` bloqueia os padrões conhecidos e
  `scripts/privacy-check.js` varre antes do envio.
- **Aprovações em duas camadas** — fila de aprovação do escritório para
  decisões do dia a dia e cartão oficial da plataforma para ações
  sensíveis (gastar, apagar, publicar, falar com outras pessoas,
  conectar contas).
- **Skill nova nunca roda sem aprovação** — revisão de funcionamento,
  segurança e adaptação antes de propor; uso só depois do "sim" do dono.
- **Dados fictícios rotulados** — qualquer número de exemplo vem marcado
  como exemplo, para nunca ser confundido com dado real.
- **Módulos desligados** — recursos opcionais começam desligados e só
  ligam por escolha explícita do dono.
