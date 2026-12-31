import { expect, test } from "@playwright/test";

const exercises = [
  { name: "Ordem das notas naturais", path: "/notas/nota-antes-ou-depois" },
  { name: "Suba ou desça semitons", path: "/notas/tom-ou-semitom" },
  { name: "Qual é a nota? (Piano)", path: "/notas/qual-e-a-nota-no-teclado" },
  { name: "Qual é a nota? (Violão)", path: "/notas/qual-e-a-nota-no-violao" },
];

test.beforeEach(async ({ page }) => {
  await page.goto("/notas");
});

test("volta para os temas a partir da lista de notas", async ({ page }) => {
  await expect(
    page.getByRole("heading", { level: 1, name: "Notas", exact: true }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Voltar", exact: true }).click();

  await expect(page).toHaveURL("/");
});

for (const { name, path } of exercises) {
  test(`abre o exercício ${name} pela lista de notas`, async ({ page }) => {
    await page
      .getByRole("link", { name: `Praticar: ${name}`, exact: true })
      .click();

    await expect(page).toHaveURL(path);
  });
}
