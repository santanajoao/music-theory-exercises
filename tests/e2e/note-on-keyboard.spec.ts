import { expect, type Page, test } from "@playwright/test";

const exercisePath = "/notas/qual-nota-piano";
const drawCSharp = 0.12;
const drawB = 0.99;
const cSharpAnswers = "Dó# (C#) ou Réb (Db)";

function getAnswerInput(page: Page) {
  return page.getByRole("textbox", { name: "Sua resposta" });
}

function getKeyboard(page: Page) {
  return page.getByRole("img", { name: "Teclado de piano", exact: true });
}

async function expectHighlightedKey(page: Page, notation: string) {
  const highlightedKeys = getKeyboard(page).locator(
    '[data-highlighted="true"]',
  );
  await expect(highlightedKeys).toHaveCount(1);
  await expect(highlightedKeys).toHaveAttribute("data-key", notation);
  await expect(highlightedKeys).toBeVisible();
}

async function openWithDraw(page: Page, randomValue: number) {
  await page.addInitScript((value) => {
    Math.random = () => value;
  }, randomValue);
  await page.goto(exercisePath);
}

async function submitAnswer(page: Page, answer: string) {
  await getAnswerInput(page).fill(answer);
  await page.getByRole("button", { name: "Responder" }).click();
}

async function advanceToB(page: Page) {
  await page.evaluate((value) => {
    Math.random = () => value;
  }, drawB);

  const nextButton = page.getByRole("button", { name: "Próxima" });
  await expect(nextButton).toBeFocused();
  await nextButton.click();

  await expectHighlightedKey(page, "B");
  await expect(getAnswerInput(page)).toBeEditable();
  await expect(getAnswerInput(page)).toHaveValue("");
  await expect(page.getByRole("status")).toBeHidden();
  await expect(page.getByRole("button", { name: "Responder" })).toBeEnabled();
}

test("mostra o exercício e volta para a lista de notas", async ({ page }) => {
  await page.goto(exercisePath);

  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Qual é a nota?",
      exact: true,
    }),
  ).toBeVisible();
  await page
    .getByRole("link", {
      name: "Voltar para os exercícios de notas",
      exact: true,
    })
    .click();

  await expect(page).toHaveURL("/notas");
});

test("mostra uma oitava e aceita o nome da nota branca destacada", async ({
  page,
}) => {
  await openWithDraw(page, 0);

  await expect(getKeyboard(page).locator("[data-key]")).toHaveCount(12);
  await expectHighlightedKey(page, "C");
  await expect(getKeyboard(page)).toHaveAccessibleDescription(
    "Tecla branca destacada na posição 1, contando da esquerda para a direita.",
  );
  await submitAnswer(page, "  dó ");

  await expect(page.getByRole("status")).toContainText("Correto! Dó (C)");
  await expect(getAnswerInput(page)).not.toBeEditable();
});

for (const answer of ["C#", "Db"]) {
  test(`aceita ${answer} como resposta para a mesma tecla preta`, async ({
    page,
  }) => {
    await openWithDraw(page, drawCSharp);

    await expectHighlightedKey(page, "C#");
    await submitAnswer(page, answer);

    await expect(page.getByRole("status")).toHaveText(
      `Correto! ${cSharpAnswers}.`,
    );
    await expect(getAnswerInput(page)).not.toBeEditable();
    await expect(page.getByRole("button", { name: "Próxima" })).toBeFocused();
  });
}

test("distingue texto inválido de nota incorreta e permite corrigir a resposta", async ({
  page,
}) => {
  await openWithDraw(page, drawCSharp);
  await expectHighlightedKey(page, "C#");

  await submitAnswer(page, "xyz");
  await expect(page.getByRole("status")).toContainText(
    "essa não parece ser uma nota aceita",
  );
  await expect(page.getByRole("button", { name: "Ver resposta" })).toBeHidden();
  await expect(getAnswerInput(page)).toBeEditable();

  await submitAnswer(page, "Dó");
  await expect(page.getByRole("status")).toContainText("Resposta incorreta");
  await expect(
    page.getByRole("button", { name: "Ver resposta" }),
  ).toBeVisible();
  await expect(page.getByRole("button", { name: "Próxima" })).toBeHidden();
  await expect(getAnswerInput(page)).toBeEditable();

  await submitAnswer(page, "Réb");
  await expect(page.getByRole("status")).toHaveText(
    `Correto! ${cSharpAnswers}.`,
  );
  await advanceToB(page);
  await submitAnswer(page, "Si");
  await expect(page.getByRole("status")).toContainText("Correto! Si (B)");
});

test("revela as grafias da tecla e permite avançar com o formulário limpo", async ({
  page,
}) => {
  await openWithDraw(page, drawCSharp);
  await expectHighlightedKey(page, "C#");

  await submitAnswer(page, "D");
  await page.getByRole("button", { name: "Ver resposta" }).click();

  await expect(page.getByRole("status")).toHaveText(
    `Resposta esperada: ${cSharpAnswers}`,
  );
  await expect(getAnswerInput(page)).not.toBeEditable();
  await expect(page.getByRole("button", { name: "Responder" })).toBeHidden();
  await expect(page.getByRole("button", { name: "Ver resposta" })).toBeHidden();
  await advanceToB(page);
});
