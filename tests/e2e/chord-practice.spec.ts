import { expect, type Page, test } from "@playwright/test";

const settingsPath = "/acordes/montar-e-trocar/configurar";
const practicePath = "/acordes/montar-e-trocar";

async function openSettingsWithPausedClock(page: Page) {
  await page.clock.install({ time: new Date("2026-01-01T00:00:00Z") });
  await page.goto(settingsPath);
  await expect(page.getByRole("radio", { name: "Médio 5 s" })).toBeChecked();
  await page.clock.pauseAt(new Date("2026-01-01T00:01:00Z"));
}

test("inicia a prática direta com troca automática e um acorde natural", async ({
  page,
}) => {
  await page.goto(practicePath);
  await expect(
    page.getByRole("heading", { level: 1, name: "Montar e tocar acordes" }),
  ).toBeVisible();

  const card = page.getByRole("region", { name: "Acorde atual" });
  await expect(card.getByText("Automática · 5 s")).toBeVisible();
  await expect(card.getByText(/^[A-G]m?$/u)).toBeVisible();
  await expect(
    card.getByRole("progressbar", {
      name: "Tempo restante para trocar de acorde",
    }),
  ).toBeVisible();

  await page
    .getByRole("link", { name: "Voltar para os exercícios de acordes" })
    .click();
  await expect(page).toHaveURL("/acordes");
});

test("reinicia a contagem ao adiantar o acorde e troca quando o novo tempo termina", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Math.random = () => 0;
  });
  await openSettingsWithPausedClock(page);
  await page.getByRole("link", { name: "Começar prática" }).click();
  await expect(page).toHaveURL(practicePath);

  const card = page.getByRole("region", { name: "Acorde atual" });
  const progress = card.getByRole("progressbar", {
    name: "Tempo restante para trocar de acorde",
  });
  await expect(card.getByText("C", { exact: true })).toBeVisible();
  await expect(progress).toHaveAttribute(
    "aria-valuetext",
    "5 segundos restantes",
  );

  await page.clock.runFor(2000);
  await expect(card.getByText("C", { exact: true })).toBeVisible();
  await expect(progress).toHaveAttribute(
    "aria-valuetext",
    "3 segundos restantes",
  );

  await page.getByRole("button", { name: "Próximo acorde" }).click();
  await expect(card.getByText("Cm", { exact: true })).toBeVisible();
  await expect(progress).toHaveAttribute(
    "aria-valuetext",
    "5 segundos restantes",
  );

  await page.clock.runFor(3000);
  await expect(card.getByText("Cm", { exact: true })).toBeVisible();
  await expect(progress).toHaveAttribute(
    "aria-valuetext",
    "2 segundos restantes",
  );

  await page.clock.runFor(2000);
  await expect(card.getByText("C", { exact: true })).toBeVisible();
  await expect(progress).toHaveAttribute(
    "aria-valuetext",
    "5 segundos restantes",
  );
});

test("mantém o acorde no modo manual e aplica as opções apenas na próxima troca", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Math.random = () => 0.99;
  });
  await openSettingsWithPausedClock(page);

  const manual = page.getByRole("radio", { name: /^Manual\b/ });
  const accidentals = page.getByRole("checkbox", { name: "Incluir acidentes" });
  const extraTypes = page.getByRole("checkbox", {
    name: "Incluir diminutos e aumentados",
  });

  await manual.check();
  await expect(
    page.getByRole("radiogroup", { name: "Tempo por acorde" }),
  ).toBeHidden();
  await accidentals.check();
  await extraTypes.check();
  await page.getByRole("link", { name: "Começar prática" }).click();

  const card = page.getByRole("region", { name: "Acorde atual" });
  await expect(card.getByText("Manual", { exact: true })).toBeVisible();
  await expect(card.getByRole("progressbar")).toBeHidden();
  await expect(card.getByText("Bb+", { exact: true })).toBeVisible();

  await page.clock.runFor(65000);
  await expect(card.getByText("Bb+", { exact: true })).toBeVisible();

  await page.getByRole("link", { name: "Configurar exercício" }).click();
  await expect(page).toHaveURL(settingsPath);
  await expect(manual).toBeChecked();
  await expect(accidentals).toBeChecked();
  await expect(extraTypes).toBeChecked();
  await extraTypes.uncheck();
  await expect(accidentals).toBeChecked();
  await page.getByRole("link", { name: "Começar prática" }).click();

  await expect(card.getByText("Bb+", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Próximo acorde" }).click();
  await expect(card.getByText("Bbm", { exact: true })).toBeVisible();
});
