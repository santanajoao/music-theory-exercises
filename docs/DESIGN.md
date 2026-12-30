# Direção visual

Este documento registra as decisões visuais atuais do app de prática de teoria
musical e os tokens que já estão configurados. Os valores de cor abaixo foram
copiados de `src/app/globals.css`; são os valores efetivos do projeto.

## Direção do produto

O app ajuda a praticar e lembrar conceitos de teoria musical por meio de
exercícios curtos. A interface deve ser clara e direta, funcionar bem no celular
e manter uma personalidade moderna e descontraída. A cor de destaque escolhida
é o laranja do tema shadcn.

Nos exercícios, a pergunta e as opções de resposta devem ser o foco principal.
Elementos de navegação e apoio devem ajudar a pessoa a escolher o assunto e
entender seu progresso sem competir com a prática.

## Tema shadcn

O projeto usa CSS variables semânticas do shadcn. Componentes e utilitários
consomem nomes como `background`, `foreground`, `primary` e `muted`, em vez de
depender diretamente de um valor de cor. Os tokens são declarados em `:root`
para o tema claro e em `.dark` para o escuro; `@theme inline` os disponibiliza
como utilitários Tailwind, por exemplo `bg-primary` e `text-muted-foreground`.

As cores usam o formato OKLCH: luminosidade, croma e matiz. Por exemplo,
`oklch(0.553 0.195 38.402)` é o valor do token `primary` no tema claro. A
configuração `baseColor: "mauve"` em `components.json` identifica a base neutra
do preset; o CSS abaixo mostra a paleta resultante que o app realmente usa,
incluindo o laranja aplicado a `primary`.

### Tema claro

| Token | Valor | Uso |
| --- | --- | --- |
| `background` | `oklch(1 0 0)` | Fundo da página |
| `foreground` | `oklch(0.145 0.008 326)` | Texto principal |
| `card` | `oklch(1 0 0)` | Superfície de cartão |
| `card-foreground` | `oklch(0.145 0.008 326)` | Conteúdo de cartão |
| `popover` | `oklch(1 0 0)` | Fundo de popover |
| `popover-foreground` | `oklch(0.145 0.008 326)` | Conteúdo de popover |
| `primary` | `oklch(0.553 0.195 38.402)` | Ação principal; laranja |
| `primary-foreground` | `oklch(0.98 0.016 73.684)` | Conteúdo sobre a ação principal |
| `secondary` | `oklch(0.967 0.001 286.375)` | Ação ou superfície secundária |
| `secondary-foreground` | `oklch(0.21 0.006 285.885)` | Conteúdo secundário |
| `muted` | `oklch(0.96 0.003 325.6)` | Superfície discreta |
| `muted-foreground` | `oklch(0.542 0.034 322.5)` | Texto de apoio |
| `accent` | `oklch(0.96 0.003 325.6)` | Destaque discreto e interação |
| `accent-foreground` | `oklch(0.212 0.019 322.12)` | Conteúdo sobre destaque |
| `destructive` | `oklch(0.577 0.245 27.325)` | Ação destrutiva ou erro |
| `border` | `oklch(0.922 0.005 325.62)` | Bordas padrão |
| `input` | `oklch(0.922 0.005 325.62)` | Borda de campos |
| `ring` | `oklch(0.711 0.019 323.02)` | Contorno de foco |
| `chart-1` | `oklch(0.837 0.128 66.29)` | Série de gráfico 1 |
| `chart-2` | `oklch(0.705 0.213 47.604)` | Série de gráfico 2 |
| `chart-3` | `oklch(0.646 0.222 41.116)` | Série de gráfico 3 |
| `chart-4` | `oklch(0.553 0.195 38.402)` | Série de gráfico 4 |
| `chart-5` | `oklch(0.47 0.157 37.304)` | Série de gráfico 5 |
| `sidebar` | `oklch(0.985 0 0)` | Fundo de barra lateral |
| `sidebar-foreground` | `oklch(0.145 0.008 326)` | Texto de barra lateral |
| `sidebar-primary` | `oklch(0.646 0.222 41.116)` | Ação principal da barra lateral |
| `sidebar-primary-foreground` | `oklch(0.98 0.016 73.684)` | Conteúdo sobre essa ação |
| `sidebar-accent` | `oklch(0.96 0.003 325.6)` | Destaque da barra lateral |
| `sidebar-accent-foreground` | `oklch(0.212 0.019 322.12)` | Conteúdo sobre o destaque |
| `sidebar-border` | `oklch(0.922 0.005 325.62)` | Bordas da barra lateral |
| `sidebar-ring` | `oklch(0.711 0.019 323.02)` | Foco na barra lateral |

### Tema escuro

| Token | Valor |
| --- | --- |
| `background` | `oklch(0.145 0.008 326)` |
| `foreground` | `oklch(0.985 0 0)` |
| `card` | `oklch(0.212 0.019 322.12)` |
| `card-foreground` | `oklch(0.985 0 0)` |
| `popover` | `oklch(0.212 0.019 322.12)` |
| `popover-foreground` | `oklch(0.985 0 0)` |
| `primary` | `oklch(0.47 0.157 37.304)` |
| `primary-foreground` | `oklch(0.98 0.016 73.684)` |
| `secondary` | `oklch(0.274 0.006 286.033)` |
| `secondary-foreground` | `oklch(0.985 0 0)` |
| `muted` | `oklch(0.263 0.024 320.12)` |
| `muted-foreground` | `oklch(0.711 0.019 323.02)` |
| `accent` | `oklch(0.263 0.024 320.12)` |
| `accent-foreground` | `oklch(0.985 0 0)` |
| `destructive` | `oklch(0.704 0.191 22.216)` |
| `border` | `oklch(1 0 0 / 10%)` |
| `input` | `oklch(1 0 0 / 15%)` |
| `ring` | `oklch(0.542 0.034 322.5)` |
| `chart-1` | `oklch(0.837 0.128 66.29)` |
| `chart-2` | `oklch(0.705 0.213 47.604)` |
| `chart-3` | `oklch(0.646 0.222 41.116)` |
| `chart-4` | `oklch(0.553 0.195 38.402)` |
| `chart-5` | `oklch(0.47 0.157 37.304)` |
| `sidebar` | `oklch(0.212 0.019 322.12)` |
| `sidebar-foreground` | `oklch(0.985 0 0)` |
| `sidebar-primary` | `oklch(0.705 0.213 47.604)` |
| `sidebar-primary-foreground` | `oklch(0.98 0.016 73.684)` |
| `sidebar-accent` | `oklch(0.263 0.024 320.12)` |
| `sidebar-accent-foreground` | `oklch(0.985 0 0)` |
| `sidebar-border` | `oklch(1 0 0 / 10%)` |
| `sidebar-ring` | `oklch(0.542 0.034 322.5)` |

## Cantos e radius

O radius base configurado é `--radius: 0.625rem`, equivalente a `10px` quando o
tamanho-base da fonte do navegador é `16px`. O tema deriva os tamanhos menores e
maiores desse valor. Assim, os componentes mantêm uma escala coerente em vez de
definirem raios independentes:

| Token Tailwind | Cálculo | Valor padrão |
| --- | --- | --- |
| `rounded-sm` | `0.625rem × 0.6` | `0.375rem` / `6px` |
| `rounded-md` | `0.625rem × 0.8` | `0.5rem` / `8px` |
| `rounded-lg` | `0.625rem` | `0.625rem` / `10px` |
| `rounded-xl` | `0.625rem × 1.4` | `0.875rem` / `14px` |
| `rounded-2xl` | `0.625rem × 1.8` | `1.125rem` / `18px` |
| `rounded-3xl` | `0.625rem × 2.2` | `1.375rem` / `22px` |
| `rounded-4xl` | `0.625rem × 2.6` | `1.625rem` / `26px` |

Use os raios menores em controles compactos e os maiores em superfícies que
precisam parecer mais macias. Preserve a escala definida nos tokens; não espalhe
valores arbitrários de `border-radius` pelos componentes.

## Tipografia atual

- **Inter** é carregada como `--font-sans` e é a família sans usada pelo tema.
- **Geist Mono** é carregada como `--font-geist-mono` para conteúdo monoespaçado.
- **Geist Sans** também é carregada como `--font-geist-sans` no layout.

As fontes são configuradas em `src/app/layout.tsx`; os tokens de fonte usados
pelo Tailwind estão em `src/app/globals.css`. Ao mudar a tipografia, atualizar
esses dois arquivos juntos.

## Tamanhos de referência para celular

- Use `text-2xl` (24 px) com `font-bold` para o título principal das telas.
- Use `p-4` (16 px) para o espaçamento interno dos cards.

Adote esses valores como ponto de partida nas próximas telas. Ajuste conforme
a legibilidade e a hierarquia do conteúdo.

## Regras de aplicação

- Use tokens semânticos do tema nas interfaces, como `bg-background`,
  `text-foreground`, `bg-primary` e `text-muted-foreground`.
- Reserve `primary` para a ação ou informação que merece maior destaque. O
  laranja é o acento principal, não uma cor para aplicar a todo elemento.
- Use `primary-foreground` para texto e ícones sobre uma superfície `primary`.
- Use `muted` e `muted-foreground` para apoio visual e conteúdo secundário.
- Mantenha foco de teclado visível usando o token `ring`.
- Mantenha as superfícies e os controles arredondados com a escala `radius`.
- Se uma tela usar elementos de sucesso, erro ou resposta, combine cor e texto
  ou ícone para que o estado não dependa somente da cor.
- A folha já define os tokens `.dark`. A disponibilidade dos valores não implica
  que exista um seletor de tema ou alternância de modo escuro na interface.

## Referências no projeto

- [Objetivo e exercícios](./objetivo-e-exercicios.md)
- [Tokens e componentes shadcn](../src/app/globals.css)
- [Configuração shadcn](../components.json)
- [Fontes e layout raiz](../src/app/layout.tsx)

## Documentação shadcn

- [Theming](https://ui.shadcn.com/docs/theming)
- [Dark mode no Next.js](https://ui.shadcn.com/docs/dark-mode/next)
