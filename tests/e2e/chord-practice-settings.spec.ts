import { expect, test } from "@playwright/test";

const settingsPath = "/acordes/montar-e-trocar/configurar";
const practicePath = "/acordes/montar-e-trocar";

test("abre com modo automático, tempo médio e opções extras desmarcadas", async ({
  page,
}) => {
  await page.goto(settingsPath);

  await expect(
    page.getByRole("heading", { level: 1, name: "Configurar exercício" }),
  ).toBeVisible();
  await expect(
    page.getByRole("radio", { name: /^Automática\b/ }),
  ).toBeChecked();
  await expect(page.getByRole("radio", { name: "Médio 5 s" })).toBeChecked();
  await expect(
    page.getByRole("checkbox", { name: "Incluir acidentes" }),
  ).not.toBeChecked();
  await expect(
    page.getByRole("checkbox", { name: "Incluir diminutos e aumentados" }),
  ).not.toBeChecked();

  await page
    .getByRole("link", { name: "Voltar para os exercícios de acordes" })
    .click();
  await expect(page).toHaveURL("/acordes");
});

for (const { name, seconds } of [
  { name: "Lento", seconds: 8 },
  { name: "Rápido", seconds: 2 },
]) {
  test(`inicia a prática com o tempo ${name} de ${seconds} segundos`, async ({
    page,
  }) => {
    await page.goto(settingsPath);
    await page.getByText(name, { exact: true }).click();
    await page.getByRole("link", { name: "Começar prática" }).click();

    await expect(page).toHaveURL(practicePath);
    await expect(page.getByText(`Automática · ${seconds} s`)).toBeVisible();
  });
}

test("limita o tempo personalizado de 1 a 60 segundos e conserva o valor durante a sessão", async ({
  page,
}) => {
  await page.goto(settingsPath);
  await page.getByText("Personalizado", { exact: true }).click();

  const seconds = page.getByRole("spinbutton", { name: "Segundos por acorde" });
  const decrease = page.getByRole("button", { name: "Diminuir um segundo" });
  const increase = page.getByRole("button", { name: "Aumentar um segundo" });

  await expect(seconds).toHaveValue("5");
  await decrease.click();
  await expect(seconds).toHaveValue("4");
  await increase.click();
  await expect(seconds).toHaveValue("5");

  await seconds.fill("0");
  await seconds.press("Tab");
  await expect(seconds).toHaveValue("1");
  await expect(decrease).toBeDisabled();

  await seconds.fill("61");
  await seconds.press("Tab");
  await expect(seconds).toHaveValue("60");
  await expect(increase).toBeDisabled();

  await seconds.fill("7");
  await page.getByRole("link", { name: "Começar prática" }).click();
  await expect(page).toHaveURL(practicePath);
  await expect(page.getByText("Automática · 7 s")).toBeVisible();

  await page.getByRole("link", { name: "Configurar exercício" }).click();
  await expect(seconds).toHaveValue("7");

  await page.reload();
  await expect(page.getByRole("radio", { name: "Médio 5 s" })).toBeChecked();
  await expect(seconds).toBeHidden();
});
