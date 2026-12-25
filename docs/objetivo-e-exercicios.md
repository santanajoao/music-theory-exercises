# Objetivo e exercícios

## Objetivo do projeto

Criar um app de prática para aprender, recordar e consolidar conhecimentos de teoria musical por meio de exercícios curtos e repetíveis. O app poderá abordar notas, música, sequências e relações entre notas, incluindo notas naturais, intervalos e acidentes.

O primeiro conteúdo em desenvolvimento é a ordem das notas naturais. Outros exercícios e assuntos poderão ser definidos e acrescentados ao longo do projeto.

## Problema

Quem aprende teoria musical precisa lidar com conhecimentos de tipos diferentes, como reconhecer notas, entender relações entre elas e recordar conceitos e sequências. Ter visto ou estudado um assunto não garante que a pessoa consiga recuperá-lo e usá-lo quando necessário. Sem oportunidades de prática distribuídas entre os assuntos, é fácil lembrar alguns conteúdos e ter dificuldade com outros.

O app deve oferecer exercícios que ajudem a praticar e consolidar esses conhecimentos por meio da lembrança ativa, com variedade suficiente para que a pessoa não dependa apenas de reconhecer uma explicação ou repetir sempre a mesma sequência. A dificuldade específica de responder qual nota vem antes ou depois de um ponto sorteado da escala é um exemplo inicial desse problema mais amplo.

## Para quem e por quê

Para quem está aprendendo teoria musical ou quer tornar mais rápida e confiável a lembrança de conceitos musicais básicos.

## História do usuário

Como pessoa que está aprendendo ou revisando teoria musical, quero praticar diferentes assuntos por meio de exercícios variados, para compreender e lembrar conceitos musicais com mais segurança.

O app deve poder abranger vários temas de teoria musical, como notas, sequências, intervalos e acidentes. A ordem das notas naturais é o primeiro exercício pensado, não o limite do produto.

## Primeiro exercício: nota anterior ou seguinte

### História do exercício

Como pessoa que está aprendendo teoria musical, quero responder perguntas variadas sobre a ordem das notas naturais, partindo de diferentes notas de referência, para praticar as relações entre as notas e lembrá-las com mais agilidade.

### Conteúdo

As sete notas naturais, nesta ordem:

`Dó → Ré → Mi → Fá → Sol → Lá → Si`

Para este exercício, a sequência retorna ao início e ao fim. Assim, depois de Si vem Dó, e antes de Dó vem Si.

A nota de referência também pode aparecer pelo nome em português ou pela cifra. O exercício deve alternar aleatoriamente entre essas formas, usando as correspondências `Dó/C`, `Ré/D`, `Mi/E`, `Fá/F`, `Sol/G`, `Lá/A` e `Si/B`.

### Funcionamento

1. O app escolhe uma nota de referência ao acaso.
2. O app escolhe ao acaso uma das direções: nota anterior ou nota seguinte.
3. O app escolhe ao acaso se apresenta a nota de referência pelo nome em português ou pela cifra.
4. A pessoa responde qual nota ocupa essa posição na sequência.
5. O app informa se a resposta está correta e apresenta a resposta esperada.

Exemplos:

- “Qual nota vem depois de Lá?” → **Si**
- “Qual nota vem antes de Mi?” → **Ré**
- “Qual nota vem depois de Si?” → **Dó**
- “Qual nota vem antes de Dó?” → **Si**
- “Qual nota vem antes de B?” → **A**
- “Qual nota vem depois de Mi?” → **Fá**

### Princípio de aprendizagem

Variar tanto a nota de referência quanto a direção reduz a dependência de repetir sempre a sequência a partir de Dó. A ordem inversa também deve aparecer nas perguntas, pois recitar de Dó a Si pode estar mais automatizado do que percorrer as notas de Si a Dó.

## Direção visual escolhida

- Usar o tema `orange` do shadcn.
- Criar uma interface moderna e descontraída, com cantos arredondados.

## Critérios iniciais do primeiro exercício

- As perguntas variam a nota de referência e a direção.
- A nota de referência aparece aleatoriamente como nome em português ou cifra.
- As cifras seguem as correspondências Dó/C, Ré/D, Mi/E, Fá/F, Sol/G, Lá/A e Si/B.
- As sete notas naturais podem ser usadas como referência.
- As respostas respeitam a continuidade circular entre Si e Dó.
- Cada resposta recebe indicação de acerto ou erro e a resposta esperada.
- Com a prática, a pessoa consegue responder às relações entre notas com mais agilidade e menos dependência de recitar a escala desde Dó.

