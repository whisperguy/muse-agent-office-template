# TVs de monitoramento

- **TV de uso** — mostra a porcentagem de uso do plano e a data de
  renovação.
- **TV de espaço** — mostra o espaço livre disponível.
- **Atualização** — automática **de hora em hora** (intervalo
  configurável na instalação) **em silêncio**: só os números nas TVs
  mudam, sem nenhum aviso em chats externos. Intervalo menor consome
  mais do plano; deixar o custo explícito na configuração.
- **Botão manual sem piscar, com carregamento** — o botão **Atualizar
  TVs** continua disponível para atualizar na hora e, enquanto a
  atualização roda, mostra **animação de carregamento** no próprio
  botão. Não há frase de status do tipo "TVs atualizadas" na barra do
  topo — o retorno visual é só a animação do botão. Ao chegar o dado
  novo, mudam só os números das TVs — sem remontar a cena, sem piscada
  e sem perder posições ou animações.
- **No modelo** — somente números fictícios, sempre rotulados como
  exemplo (ver `data/example-monitoring.json`).
- **Na instalação** — cada pessoa conecta a própria fonte de dados, fora
  deste repositório. Números reais nunca são commitados aqui.
- Se um dado não puder ser obtido, a TV mostra "indisponível" em vez de
  inventar um valor.
