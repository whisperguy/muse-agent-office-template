# Elevador, ascensorista e sistema de andares (v1.1-beta)

> **Status: beta.** Esta é a novidade da versão **v1.1-beta** do modelo.
> A **v1.0** é a versão estável sem elevador. Quem instala a partir da
> v1.1-beta já nasce com o elevador; quem prefere só o térreo pode
> instalar a v1.0 e adotar o elevador depois, por lista de diferenças
> aprovada. Todos os nomes aqui são fictícios/de exemplo — o nome do
> ascensorista e dos andares é definido na instalação de cada pessoa.

## Por que um elevador

O escritório de um andar só enche rápido. Quando a equipe cresce ou
surge um tema novo (por exemplo, um andar focado num canal, num
projeto ou numa área), apertar tudo na mesma cena mistura funções e
deixa a tela ilegível. O elevador é a porta de expansão: cada andar
novo tem equipe, mesas e decoração próprias, sem mexer no térreo.

## O elevador na cena (visual)

- **Silhueta mínima na parede lateral**, seguindo o mesmo modelo das
  janelas: vista de cima, só o **vão escuro embutido** na parede, a
  **fresta dourada de luz** na borda da porta, a **luzinha do painel
  de andares** e o **andar atual projetado como luz no chão** na
  frente (ex.: "T" de térreo). Nada de caixa desenhada por cima da
  cena — o elevador é sugerido pela luz, não por um móvel gigante.
- Fica num **canto livre da parede lateral**, sem roubar mesa, sala
  nem passagem. O local exato é escolhido no plano de instalação.
- Clicar na silhueta abre o **menu de andares** (igual a clicar no
  ascensorista).

## O ascensorista

- Um **NPC ascensorista** fica de plantão na frente do elevador,
  encostado na parede: mesma aparência de um agente da equipe, vestido
  de ascensorista (uniforme/quepe), mas **não é um agente** — não
  recebe ordens, não tem fila, não gasta plano e não precisa de
  animação de trabalho. É cenário vivo, como o pet do escritório.
- O **nome dele é escolhido na instalação** (exemplo fictício:
  "Otávio"). Nenhum nome de instalação real entra no modelo.
- **Clicar no ascensorista abre o menu de andares.**

## Menu de andares e mecânica de novo andar

- O menu lista os **andares existentes** (o térreo nasce como andar
  atual) e a opção **"Criar novo andar"**.
- Ao pedir um andar novo, o dono **descreve o foco dele** (tema,
  equipe, o que vai morar lá). O pedido **cai na fila de aprovação**
  do escritório — **nada é construído antes de o dono aprovar** nessa
  fila. Aprovado, o assistente gera o layout de acordo com a
  descrição (salas, mesas, decoração no tema), em etapas, com a placa
  de manutenção ligada só durante a obra de verdade.
- Clicar num andar existente **troca a cena** para ele. Cada andar tem
  equipe, mesas e decoração próprias.
- Andar novo só nasce com **função clara** — nada de prédio vazio com
  mesa sobrando. Gerar um andar consome plano na criação (é uma cena
  nova); depois de pronto, aberto não gasta — só trabalho de verdade
  gasta, igual ao térreo.

## Regras dos andares (valem desde o primeiro andar novo)

- **O assistente-chefe fica no térreo**, como chefe geral. Cada andar
  novo ganha um **representante robótico do chefe**, gerado junto com
  o andar: um totem com um monitor onde aparece a cara do chefe.
- Antes de criar um agente novo, **perguntar em qual andar ele vai
  morar**; só então gerar a mesa e o agente naquele andar.
- O **pet do térreo não gosta de elevador** e fica no térreo. Cada
  andar tem um **pet pequeno próprio**, sorteado/definido na criação
  do andar.
- **TVs de monitoramento ficam no andar principal.** Andar novo só
  ganha TV se fizer sentido para o tema dele.
- **Placa de manutenção por andar**: obra num andar não congela os
  outros andares nem o térreo.
- **Uma só fila de aprovação e um só balcão de ordens** para todos os
  andares, com etiqueta dizendo de qual andar veio cada item — menos
  processo, nenhuma aprovação escondida num andar esquecido.
- As regras de sempre continuam valendo em qualquer andar: fila por
  agente, progresso só por etapa real, vigia de ordem parada, caixa
  de entregas e cartão oficial de aprovação para ação sensível (o
  elevador não autoriza nada).

## Instalação e atualização

- Instalando pela **v1.1-beta**: o elevador + ascensorista + menu de
  andares entram já no núcleo da cena, com o térreo como único andar.
  Nenhum andar extra é criado sem o dono pedir e aprovar.
- Atualizando da **v1.0**: o elevador chega como item de lista de
  diferenças, só com aprovação do dono, preservando nomes, equipe e
  dados existentes.
- Selo de versão na barra do topo mostra a versão instalada
  (ex.: `● v1.1-beta`), alinhado ao canto superior esquerdo do frame,
  com o relógio no canto superior direito.
