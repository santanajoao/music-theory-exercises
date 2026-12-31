# Exercícios de teoria musical

App web de uso pessoal para aprender teoria musical e praticar teclado e violão. Novos exercícios são adicionados conforme os estudos avançam e surgem novas necessidades de prática.

## Tecnologias

O app usa **Next.js, React e TypeScript**, com **Tailwind CSS e shadcn/ui**. A stack foi escolhida pela simplicidade e pela boa experiência de desenvolvimento, para criar e testar exercícios rapidamente.

Os exercícios rodam no próprio navegador, tanto no celular quanto no computador.

## Como rodar localmente

Com `nvm` e `pnpm` instalados, execute:

```bash
git clone https://github.com/santanajoao/music-theory-exercises.git
cd music-theory-exercises
nvm use
pnpm install
pnpm dev
```

O `nvm use` seleciona o Node.js 24. Depois de iniciar o app, abra [localhost:3000](http://localhost:3000) no navegador.

## Licença

[GNU Affero General Public License v3.0](LICENSE).
