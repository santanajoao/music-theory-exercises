import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/acordes");
});

test("volta para os temas a partir da lista de acordes", async ({ page }) => {
  await expect(
    page.getByRole("heading", { level: 1, name: "Acordes", exact: true }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Voltar", exact: true }).click();

  await expect(page).toHaveURL("/");
});

test("abre a configuração do exercício pela lista de acordes", async ({
  page,
}) => {
  await expect(
    page.getByRole("heading", {
      level: 2,
      name: "Montar e tocar acordes",
      exact: true,
    }),
  ).toBeVisible();
  await page
    .getByRole("link", {
      name: "Praticar: Montar e tocar acordes",
      exact: true,
    })
    .click();

  await expect(page).toHaveURL("/acordes/montar-e-trocar/configurar");
});

test("abre a configuração de Qual é a tríade? pela lista de acordes", async ({
  page,
}) => {
  await page
    .getByRole("link", { name: "Praticar: Qual é a tríade?", exact: true })
    .click();

  await expect(page).toHaveURL("/acordes/qual-e-a-triade/configurar");
});
