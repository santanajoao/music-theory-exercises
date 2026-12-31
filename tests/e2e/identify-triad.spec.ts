import { expect, type Page, test } from "@playwright/test";

const settingsPath = "/acordes/qual-triade/configurar";
const practicePath = "/acordes/qual-triade";

function getAnswerInput(page: Page) {
  return page.getByRole("textbox", { name: "Sua resposta" });
}

function getKeyboard(page: Page) {
  return page.getByRole("img", { name: "Teclado de piano", exact: true });
}

async function expectHighlightedKeys(page: Page, keys: string[]) {
  const highlightedKeys = getKeyboard(page).locator('[data-highlighted="true"]');
  await expect(highlightedKeys).toHaveCount(keys.length);
  for (const key of keys) {
    await expect(getKeyboard(page).locator(`[data-key="${key}"]`)).toHaveAttribute(
      "data-highlighted",
      "true",
    );
  }
}

async function openWithConstantDraw(page: Page, randomValue: number) {
  await page.addInitScript((value) => {
    Math.random = () => value;
  }, randomValue);
  await page.goto(practicePath);
}

async function submitAnswer(page: Page, answer: string) {
  await getAnswerInput(page).fill(answer);
  await page.getByRole("button", { name: "Responder" }).click();
}

test("mostra o exercício e volta para a lista de acordes", async ({ page }) => {
  await page.goto(practicePath);

  await expect(
    page.getByRole("heading", { level: 1, name: "Qual é a tríade?", exact: true }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Voltar para os exercícios de acordes" }).click();
  await expect(page).toHaveURL("/acordes");
});

test("aceita a cifra correta da tríade destacada", async ({ page }) => {
  // random 0 => quality major, root C
  await openWithConstantDraw(page, 0);

  await expect(getKeyboard(page).locator("[data-key]")).toHaveCount(20);
  await expectHighlightedKeys(page, ["C1", "E1", "G1"]);

  await submitAnswer(page, "c");

  await expect(page.getByRole("status")).toHaveText("Correto! C.");
  await expect(getAnswerInput(page)).not.toBeEditable();
  await expect(page.getByRole("button", { name: "Próxima" })).toBeFocused();
});

test("permite tentar de novo, ver resposta e avançar", async ({ page }) => {
  await openWithConstantDraw(page, 0);
  await expectHighlightedKeys(page, ["C1", "E1", "G1"]);

  await submitAnswer(page, "Cm");
  await expect(page.getByRole("status")).toHaveText(
    "Resposta incorreta. Tente outra vez ou veja a resposta.",
  );
  await expect(page.getByRole("button", { name: "Ver resposta" })).toBeVisible();

  await page.getByRole("button", { name: "Ver resposta" }).click();
  await expect(page.getByRole("status")).toHaveText("Resposta esperada: C");
  await expect(getAnswerInput(page)).not.toBeEditable();

  // Next draw: quality minor (index 1 of 2 => 0.9), root C (index 0 of 7 => 0)
  await page.evaluate(() => {
    const values = [0.9, 0];
    let index = 0;
    Math.random = () => values[Math.min(index++, values.length - 1)] ?? 0;
  });
  await page.getByRole("button", { name: "Próxima" }).click();

  await expectHighlightedKeys(page, ["C1", "D#1", "G1"]);
  await expect(getAnswerInput(page)).toBeEditable();
  await expect(getAnswerInput(page)).toHaveValue("");
});

test("aplica opções da configuração na próxima pergunta", async ({ page }) => {
  // Next draw: quality sus4 (index 3 of [major,minor,sus2,sus4] => 0.9), root A#/Bb (index 11 of 12 => 0.99)
  await page.addInitScript(() => {
    const values = [0.9, 0.99];
    let index = 0;
    Math.random = () => values[Math.min(index++, values.length - 1)] ?? 0;
  });

  await page.goto(settingsPath);
  await page.getByRole("checkbox", { name: "Incluir acidentes" }).check();
  await page.getByRole("checkbox", { name: "Incluir acordes suspensos" }).check();
  await page.getByRole("checkbox", { name: "Incluir diminutos e aumentados" }).check();
  await page.getByRole("checkbox", { name: "Incluir diminutos e aumentados" }).uncheck();

  await page.getByRole("link", { name: "Começar prática" }).click();
  await expect(page).toHaveURL(practicePath);

  // sus4 of A#/Bb: A#1, D#2, F2
  await expectHighlightedKeys(page, ["A#1", "D#2", "F2"]);
  await submitAnswer(page, "bbsus4");
  await expect(page.getByRole("status")).toHaveText("Correto! A#sus4.");
});
