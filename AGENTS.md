<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Princípios de desenvolvimento

- Resolva a necessidade atual com código simples, claro e fácil de localizar, entender, alterar e evoluir. Separe as responsabilidades para que mudanças nas regras fiquem concentradas onde fazem sentido.
- Adote abstrações e bibliotecas quando simplificarem um caso concreto. Considere a facilidade de desenvolver, manter e evoluir com elas.
- Em TypeScript, prefira `interface` para descrever objetos, incluindo props de componentes. Use `type` quando precisar de recursos como uniões (`|`), interseções (`&`) ou tipos derivados de constantes, como `NoteFeedback`.

## Interface mobile

- Antes de criar ou alterar UI, consulte o [catálogo oficial do shadcn/ui](https://ui.shadcn.com/docs/components). Reutilize os componentes já instalados. Quando houver um componente adequado no catálogo, instale e use a versão compatível com o projeto se ela simplificar a implementação ou melhorar a consistência.
- Projete o app web para uso no celular. Em telas maiores, mantenha a mesma composição e centralize a área de conteúdo.
- Faça o conteúdo ocupar a largura disponível nas telas menores, com espaçamento lateral, e aplique uma largura máxima em um layout ou contêiner compartilhado.
- Prefira os tamanhos da escala do Tailwind para texto, ícones, espaçamento e dimensões. Quando não houver valor exato, escolha o tamanho acima ou abaixo considerando a legibilidade, a hierarquia visual e o espaço disponível no celular. Use um valor arbitrário só quando as opções da escala prejudicarem o resultado.

## Rotas e organização das telas

- Mantenha todo `src/app/**/page.tsx` como Server Component. Use o arquivo da rota para declarar os metadados e renderizar o componente de tela importado.
- Implemente a interface em um componente de tela separado, como `LoginScreen`. Agrupe a tela e os arquivos específicos da funcionalidade em sua própria pasta. Crie subpastas como `components/`, `schemas/` e `actions/` conforme forem necessárias.
- Separe lógica de UI nos componentes interativos: coloque estado, efeitos, integração com formulários e handlers em um hook do componente (como `useLoginForm`) e mantenha o componente focado na renderização. O componente pode tratar detalhes de UI, como renderização condicional e composição visual.
- No JSX, só deixe um handler inline se for uma chamada direta e simples que caiba em uma linha, como `onClick={() => callFn(id)}` ou `onSomething={(_, value) => callFn(value)}`. Se precisar de condições ou de vários passos, extraia uma função nomeada e passe a referência, como `onSubmit={handleSubmit}`.
- Mantenha o hook específico ao lado do componente que o usa (ex.: `components/login-form/login-form.tsx` e `use-login-form.ts`), sem barrel export (`index.ts`). Hooks reutilizáveis entre componentes ou features ficam em uma pasta `hooks/`.
- Templates e páginas temporárias de teste podem usar uma estrutura mínima e manter a interface no próprio `page.tsx`.

## Renderização

- Ao criar uma página ou funcionalidade, avalie o que pode ser pré-renderizado, o que depende da requisição e o que precisa rodar no navegador.
- Prefira manter páginas e layouts como Server Components. Use geração estática (SSG) quando o conteúdo puder ser preparado sem dados da requisição. Use renderização no servidor por requisição (SSR) quando a resposta depender de dados como a sessão do usuário.
- Use Client Components nas partes que precisam de interatividade, estado local ou APIs do navegador. Um formulário interativo pode compor tanto uma página pré-renderizada quanto uma página renderizada por requisição.

## Testes

- Priorize testes E2E com Playwright. O objetivo é verificar tarefas completas do ponto de vista de quem usa o app, como navegar, responder e receber feedback ou configurar e praticar um exercício.
- Interaja pelo navegador como a pessoa faria. Use locators como `getByRole` e `getByLabel`, com os nomes definidos na interface. Verifique resultados visíveis e use o build de produção para os fluxos E2E.
- Use Vitest em ambiente Node para regras e funções determinísticas que mereçam cobertura isolada, como combinações e casos de borda difíceis de reproduzir pela interface. Dê preferência ao E2E quando o que importa é o comportamento percebido por quem usa o app.
- Mantenha os testes independentes. Em fluxos com sorteio ou cronômetro, controle apenas o necessário para reproduzir o cenário e use as esperas do Playwright para mudanças observáveis na interface.
- Coloque testes E2E em `tests/e2e/` e testes unitários `*.test.ts` ao lado do código que cobrem. Mantenha os imports de testes e de suas dependências restritos às suítes e às configurações dos runners.

## Variáveis de ambiente

- Nunca leia arquivos `.env` reais (`.env`, `.env.local`, etc.). Para verificar configuração, consulte apenas nomes de variáveis ou arquivos de exemplo (`.env.example`).

## Ambiente de desenvolvimento

- Execute `nvm use` para selecionar a versão do Node indicada em `.nvmrc`.
- Use `pnpm` para instalar dependências e executar scripts. A versão do pnpm está no campo `packageManager` do `package.json`.

## Mensagens de commit

- Use sempre Conventional Commits. Escolha o tipo que descreve a mudança principal, como `feat`, `fix`, `refactor`, `chore`, `build`, `test` ou `docs`.
- Escreva toda a mensagem do commit em minúsculas, incluindo o título e o corpo.
- Prefira um título curto e claro em uma linha.
- Quando um commit reunir várias mudanças relacionadas e precisar de contexto, mantenha o título curto. Deixe uma linha em branco e destaque cada mudança relevante em um item no corpo da mensagem.
- Sempre sugira a mensagem do commit e aguarde confirmação antes de executar o commit.

```text
feat: cria modal de substituição de treino

- refatora modal de criação para ser customizavel
- cria modal de substituição usando o modal reutilizável
```
