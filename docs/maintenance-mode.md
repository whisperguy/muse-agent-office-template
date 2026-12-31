# Modo manutenção do escritório

Quando o próprio escritório está em obra (layout, animação, ambiente,
iluminação etc.), ele congela atrás de uma placa grande e visível
(ex.: "Em Manutenção — atualizaremos a tela em breve"), com agentes,
mascote, animações e telefones parados e ordens/aprovações bloqueadas.

Regras aprendidas em uso:

- **Só ligar com a obra realmente começada** — nunca só no planejamento.
  Ligar exige confirmação explícita de início e o id da ordem que está
  fazendo a obra (isso também avança a barra dela para "trabalhando").
- **Desligar assim que aplicar**, ou se a obra falhar, travar ou for
  cancelada; ao desligar, a janela do dono atualiza uma vez e volta ao
  normal, sem laço de recarregamento. Nunca deixar a placa esquecida:
  a vigia desliga sozinha se a obra parar.
- **Fail-open** — se a checagem de manutenção falhar, o escritório abre
  normalmente. A placa só aparece depois de carregar, com a manutenção
  confirmada positivamente (nunca tela preta por causa da placa).
- Obra demorando demais (ex.: mais de 2 horas) mostra aviso na placa,
  sem desligar sozinha.
