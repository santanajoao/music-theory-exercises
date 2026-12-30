# Objetivo e exercícios

## Objetivo do projeto

Criar um app para praticar e consolidar conhecimentos de teoria musical por
meio de exercícios curtos e repetíveis. O app pode abranger notas, relações
entre notas, intervalos, acidentes e acordes.

## Problema

Estudar um conceito não garante que a pessoa consiga lembrá-lo e aplicá-lo com
agilidade. O app deve oferecer prática variada de recuperação ativa para que a
pessoa construa lembrança mais rápida e confiável, sem depender só de reler
explicações ou repetir uma sequência sempre do mesmo jeito.

## História do usuário

Como pessoa que está aprendendo ou revisando teoria musical, quero praticar
diferentes assuntos por meio de exercícios variados, para compreender e lembrar
conceitos musicais com mais segurança.

## Organização do produto

### Temas

Os temas são os assuntos principais escolhidos na tela inicial:

- **Notas** — ordem das notas e movimento entre notas.
- **Acordes** — reconhecer, montar e tocar acordes, além de praticar trocas.

### Exercícios

Um tema reúne uma ou mais práticas com uma tarefa clara. Os exercícios definidos
até agora são:

| Tema | Exercício | O que pratica |
| --- | --- | --- |
| Notas | Nota anterior ou seguinte | Recuperar a ordem das notas naturais |
| Notas | Tom ou semitom acima ou abaixo | Encontrar uma nota a partir de uma distância e direção |
| Acordes | Montar e trocar acordes | Tocar acordes sorteados e mudar entre eles |

### Itens musicais

“Item” significa o conteúdo sorteado dentro de um exercício, não uma categoria
de navegação nem uma página:

- No tema Notas, um item é uma nota usada como referência ou resposta.
- No tema Acordes, um item é uma cifra formada por fundamental e qualidade,
  como `C`, `Cm`, `Cdim` ou `C+`.

### Páginas e fluxo

1. **Início** — apresenta os temas Notas e Acordes e permite escolher um.
2. **Detalhe do tema** — lista os exercícios daquele tema.
3. **Configuração do exercício** — mostra as opções específicas antes de
   começar; pode ficar junto da tela de detalhe quando isso deixar o fluxo
   simples.
4. **Prática** — apresenta as perguntas ou acordes e recebe a ação da pessoa.

A primeira tela pedida ao Stitch é somente a página Início. As outras páginas
servem para definir a organização do produto e não fazem parte desse pedido
visual inicial.

## Tema Notas

### Resposta e feedback

Nos exercícios de nota anterior/seguinte e tom/semitom, a pessoa digita uma
resposta curta, sem alternativas visíveis. O app aceita o nome da nota em
português ou a cifra correspondente.

- Resposta correta: mostrar feedback verde e seguir para a próxima pergunta.
- Resposta incorreta: mostrar feedback vermelho, manter a pergunta e permitir
  outra tentativa sem revelar a resposta.
- Depois de um erro, disponibilizar **Ver resposta**. Ao revelar, mostrar a
  nota esperada e oferecer **Próxima**.

O significado de certo/errado deve aparecer em texto ou ícone além da cor.

### Exercício: nota anterior ou seguinte

#### Objetivo

Praticar a ordem das notas naturais sem depender sempre de recitar a escala a
partir de Dó.

#### Conteúdo e funcionamento

As notas naturais são:

`Dó → Ré → Mi → Fá → Sol → Lá → Si`

O exercício sorteia uma nota de referência e pergunta qual nota natural vem
antes ou depois. A sequência é circular: depois de Si vem Dó e antes de Dó vem
Si. A nota de referência e a direção variam aleatoriamente. A referência também
pode aparecer como nome em português ou cifra:

`Dó/C`, `Ré/D`, `Mi/E`, `Fá/F`, `Sol/G`, `Lá/A`, `Si/B`.

Exemplos:

- Qual nota vem depois de Lá? → **Si**
- Qual nota vem antes de Mi? → **Ré**
- Qual nota vem depois de Si? → **Dó**
- Qual nota vem antes de Dó? → **Si**
- Qual nota vem antes de B? → **A**

Este exercício é sobre a ordem dos nomes das notas naturais. O passo pode ser
um tom ou um semitom conforme as notas vizinhas; a pergunta não pede uma
distância fixa.

### Exercício: tom ou semitom acima ou abaixo

#### Objetivo

Praticar movimento por uma distância musical definida, distinguindo direção e
tamanho do passo.

#### Funcionamento definido

O app apresenta uma nota de referência, uma direção (acima ou abaixo) e uma
distância (um tom ou um semitom). A pessoa responde qual nota resulta desse
movimento. Este exercício trata distância; não é uma pergunta sobre o próximo
nome na ordem das notas naturais.

O uso de acidentes e a grafia enarmônica das respostas ainda precisam ser
definidos. Quando o exercício incluir acidentes, a pergunta deve dizer com
clareza se quer um tom ou semitom e em qual direção.

## Tema Acordes

### Exercício: montar e trocar acordes

#### Objetivo

Praticar a leitura de cifras, a montagem do acorde no instrumento e a troca para
outro acorde.

#### Conteúdo

O app sorteia acordes maiores, menores, diminutos e aumentados. A pessoa monta e
toca o acorde indicado e pode seguir para o próximo.

As cifras podem usar notações equivalentes para a mesma qualidade. Por exemplo,
um acorde diminuto com fundamental Dó pode aparecer como `Cdim` ou `C°`; um
acorde aumentado pode aparecer como `Caug` ou `C+`. A notação apresentada pode
variar entre perguntas para praticar o reconhecimento das formas.

#### Configuração e andamento

- Neste exercício, as escolhas ficam em memória ao navegar entre a configuração
  e a prática. Ao abrir a prática diretamente ou recarregar a página, a sessão
  começa no modo **Automático**, com tempo **Médio (5 segundos por acorde)**.
  **Incluir acidentes** e **Incluir acordes diminutos e aumentados** começam
  desligadas.
- O conjunto inicial usa acordes maiores e menores com fundamentais naturais.
- A pessoa pode ativar **Incluir acordes diminutos e aumentados**. As duas
  qualidades são ativadas juntas.
- A pessoa pode ativar **Incluir acidentes**, para sortear cifras como `C#` e
  `C#m`.
- A tela de configuração oferece uma escolha única para o modo de troca:
  - **Automático** — configura o tempo entre acordes; quando o tempo termina, o
    app avança para outro acorde.
  - **Manual** — o acorde atual permanece até a pessoa clicar em **Próximo
    acorde**.
- No modo automático, a pessoa escolhe entre os ritmos **Lento**, **Médio**,
  **Rápido** e **Personalizado**. O intervalo é expresso em segundos por acorde.
  Valores iniciais sugeridos para os três ritmos são 8, 5 e 2 segundos; são
  referências para o primeiro desenho, não uma convenção musical fixa.
- No modo personalizado, a pessoa informa o intervalo em segundos.
- No modo automático, o botão **Próximo acorde** também permite avançar antes
  do tempo terminar, caso a pessoa já tenha conseguido tocar o acorde. O tempo
  do novo acorde começa ao avançar.
- As opções de acidentes e qualidades são independentes e aparecem como caixas
  de seleção, desmarcadas inicialmente. São configuradas antes de começar e
  também podem ser alteradas durante a prática em um painel de configurações.
  Uma alteração afeta os acordes sorteados a partir do próximo avanço; não
  troca o acorde que já está na tela.
- Na prática automática, uma barra ou outro indicador discreto mostra o tempo
  restante até a próxima troca. Na prática manual, não há contagem regressiva.

O app não tenta validar o som do instrumento pelo microfone nesta versão.

## Direção visual

- Usar o tema `orange` do shadcn.
- Criar uma interface moderna e descontraída, com cantos arredondados.
- Priorizar o uso no celular e manter a área de conteúdo centralizada em telas
  maiores.

## Decisões em aberto

- Para o exercício de tom/semitom, quais grafias de acidentes devem ser aceitas
  ou sorteadas (sustenidos, bemóis ou ambas)?
- Qual unidade e intervalo de ajuste usar para o tempo das trocas automáticas
  de acorde?
- Os valores iniciais de 8, 5 e 2 segundos para os ritmos Lento, Médio e Rápido
  precisam ser confirmados durante o protótipo.

## Referências no projeto

- [Direção visual e tokens](./DESIGN.md)
