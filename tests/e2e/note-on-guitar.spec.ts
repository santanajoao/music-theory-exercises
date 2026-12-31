import { expect, type Page, test } from "@playwright/test";

const exercisePath = "/notas/qual-nota-violao";

function getAnswerInput(page: Page) {
  return page.getByRole("textbox", { name: "Sua resposta" });
}

function getFretboard(page: Page) {
  return page.getByRole("img", { name: "Braço do violão", exact: true });
}

async function openWithDraw(page: Page, values: number[]) {
  await page.addInitScript((drawValues) => {
    let index = 0;
    Math.random = () => {
      const value = drawValues[Math.min(index, drawValues.length - 1)] ?? 0;
      index += 1;
      return value;
    };
  }, values);
  await page.goto(exercisePath);
}

async function submitAnswer(page: Page, answer: string) {
  await getAnswerInput(page).fill(answer);
  await page.getByRole("button", { name: "Responder" }).click();
}

test("mostra o exercício e volta para a lista de notas", async ({ page }) => {
  await page.goto(exercisePath);

  await expect(
    page.getByRole("heading", { level: 1, name: "Qual é a nota?", exact: true }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Voltar para os exercícios de notas" }).click();
  await expect(page).toHaveURL("/notas");
});

test("mostra corda solta e aceita a resposta correta", async ({ page }) => {
  // stringIndex 0 (high E), fret 0 => E
  await openWithDraw(page, [0, 0]);

  await expect(page.getByTestId("guitar-note-dot")).toHaveCount(0);
  await expect(getFretboard(page).locator('[data-string-index="0"]')).toHaveAttribute(
    "data-highlighted",
    "true",
  );
  await expect(getFretboard(page)).toHaveAccessibleDescription(
    "Nota destacada na corda 1 solta, contando de cima para baixo.",
  );

  await submitAnswer(page, "E");

  await expect(page.getByRole("status")).toHaveText("Correto! Mi (E) ou Fáb (Fb).");
  await expect(getAnswerInput(page)).not.toBeEditable();
  await expect(page.getByRole("button", { name: "Próxima" })).toBeFocused();
});

test("permite tentar de novo, ver resposta e avançar para uma casa", async ({ page }) => {
  // stringIndex 0 (high E), fret 1 => F
  await openWithDraw(page, [0, 1 / 8]);
  const dot = page.getByTestId("guitar-note-dot");
  await expect(dot).toHaveAttribute("data-string", "1");
  await expect(dot).toHaveAttribute("data-fret", "1");

  await submitAnswer(page, "G");
  await expect(page.getByRole("status")).toContainText("Resposta incorreta");
  await expect(page.getByRole("button", { name: "Ver resposta" })).toBeVisible();

  await page.getByRole("button", { name: "Ver resposta" }).click();
  await expect(page.getByRole("status")).toHaveText("Resposta esperada: Fá (F) ou Mi# (E#)");

  // next draw: string 5 (low E), fret 5 => A
  await page.evaluate(() => {
    const values = [0.99, 5 / 8];
    let index = 0;
    Math.random = () => values[Math.min(index++, values.length - 1)] ?? 0;
  });
  await page.getByRole("button", { name: "Próxima" }).click();

  await expect(page.getByTestId("guitar-note-dot")).toHaveAttribute("data-string", "6");
  await expect(page.getByTestId("guitar-note-dot")).toHaveAttribute("data-fret", "5");
  await expect(getAnswerInput(page)).toHaveValue("");
  await expect(getAnswerInput(page)).toBeEditable();
});
