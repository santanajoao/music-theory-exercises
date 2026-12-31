import { expect, type Page, test } from "@playwright/test";

const questionPattern = /^Qual nota vem (antes|depois) de (.+)\?$/u;

async function readQuestion(page: Page) {
  const questionText = page.getByText(questionPattern);
  await expect(questionText).toBeVisible();
  const text = await questionText.textContent();
  const match = text?.match(questionPattern);
  if (!match) {
    throw new Error(`Pergunta inesperada: ${text}`);
  }
  return { direction: match[1], reference: match[2] };
}

function getAnswerInput(page: Page) {
  return page.getByRole("textbox", { name: "Sua resposta" });
}

async function fixQuestion(page: Page) {
  await page.addInitScript(() => {
    Math.random = () => 0;
  });
  await page.reload();
  await expect(page.getByText("Qual nota vem antes de Dó?")).toBeVisible();
}

async function fixNextQuestion(page: Page) {
  await page.evaluate(() => {
    Math.random = () => 0.99;
  });
}

async function answerIncorrectly(page: Page) {
  await getAnswerInput(page).fill("Dó");
  await page.getByRole("button", { name: "Responder" }).click();
}

test.beforeEach(async ({ page }) => {
  await page.goto("/notas/nota-antes-ou-depois");
});

test("mostra o título do exercício e volta para a lista de notas", async ({
  page,
}) => {
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Ordem das notas naturais",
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

test("mostra a direção e habilita o campo de resposta", async ({ page }) => {
  const { direction } = await readQuestion(page);
  const directionLabel = direction === "antes" ? "Antes" : "Depois";
  await expect(page.getByText(directionLabel, { exact: true })).toBeVisible();
  await expect(getAnswerInput(page)).toBeVisible();
  await expect(getAnswerInput(page)).toBeEnabled();
  await expect(getAnswerInput(page)).toHaveValue("");
  await expect(page.getByRole("button", { name: "Responder" })).toBeEnabled();
  await expect(page.getByRole("status")).toHaveCount(0);
});

test("sorteia notas diferentes e perguntas de antes e depois", async ({
  page,
}) => {
  const maxDraws = 20;
  const directions = new Set<string>();
  const names = new Set<string>();
  const notations = new Set<string>();
  let drawCount = 0;
  let hasDifferentNotes = false;

  while (drawCount < maxDraws) {
    if (drawCount > 0) await page.reload();

    const { direction, reference } = await readQuestion(page);
    directions.add(direction);
    const labels = /^[A-G]$/u.test(reference) ? notations : names;
    labels.add(reference);
    drawCount += 1;

    hasDifferentNotes = names.size > 1 || notations.size > 1;
    if (directions.size === 2 && hasDifferentNotes) break;
  }

  console.log(`Sorteios observados: ${drawCount}`);
  expect(directions.has("antes")).toBe(true);
  expect(directions.has("depois")).toBe(true);
  expect(hasDifferentNotes).toBe(true);
});

test("remove espaços e capitaliza a primeira letra ao digitar", async ({
  page,
}) => {
  const input = getAnswerInput(page);
  await expect(input).toBeEnabled();
  await input.fill("  dó ");
  await expect(input).toHaveValue("Dó");
});

test("avisa que a resposta digitada não é uma nota", async ({ page }) => {
  await getAnswerInput(page).fill("xyz");
  await page.getByRole("button", { name: "Responder" }).click();

  await expect(
    page.getByText(
      "Ops, essa não parece ser uma nota aceita. Confira o que você digitou.",
    ),
  ).toBeVisible();
  await expect(getAnswerInput(page)).toBeEnabled();
  await expect(page.getByRole("button", { name: "Responder" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Próxima" })).toHaveCount(0);
});

test("pede uma nota natural ao receber uma nota com acidente", async ({
  page,
}) => {
  await getAnswerInput(page).fill("C#");
  await page.getByRole("button", { name: "Responder" }).click();

  await expect(
    page.getByText("Considere apenas as notas naturais."),
  ).toBeVisible();
  await expect(getAnswerInput(page)).toBeEnabled();
  await expect(page.getByRole("button", { name: "Responder" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Próxima" })).toHaveCount(0);
});

test("aceita a resposta certa em uma segunda tentativa", async ({ page }) => {
  await fixQuestion(page);
  await answerIncorrectly(page);

  await expect(
    page.getByText("Resposta incorreta. Tente outra vez ou veja a resposta."),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Ver resposta" }),
  ).toBeVisible();
  await expect(getAnswerInput(page)).toBeEditable();
  const respondButton = page.getByRole("button", { name: "Responder" });
  await expect(respondButton).toBeVisible();
  await expect(page.getByRole("button", { name: "Próxima" })).toHaveCount(0);

  await getAnswerInput(page).fill("Si");
  await respondButton.click();

  await expect(page.getByRole("status")).toHaveText("Correto! Si (B).");
});

test("revela a nota esperada, foca Próxima e permite avançar", async ({
  page,
}) => {
  await fixQuestion(page);
  await answerIncorrectly(page);
  await page.getByRole("button", { name: "Ver resposta" }).click();

  await expect(page.getByText("Resposta esperada: Si (B)")).toBeVisible();
  await expect(getAnswerInput(page)).not.toBeEditable();

  const nextButton = page.getByRole("button", { name: "Próxima" });
  await expect(nextButton).toBeVisible();
  await expect(nextButton).toBeFocused();
  await expect(page.getByRole("button", { name: "Responder" })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Ver resposta" })).toHaveCount(
    0,
  );

  await fixNextQuestion(page);
  await nextButton.click();

  await expect(page.getByText("Qual nota vem depois de B?")).toBeVisible();
  await expect(getAnswerInput(page)).toBeEditable();
  await expect(getAnswerInput(page)).toHaveValue("");
  await expect(page.getByRole("status")).toBeHidden();
  await expect(page.getByRole("button", { name: "Responder" })).toBeEnabled();
});

test("aceita nome e cifra e foca Próxima ao acertar", async ({ page }) => {
  await fixQuestion(page);
  await getAnswerInput(page).fill("Si");
  await page.getByRole("button", { name: "Responder" }).click();

  await expect(page.getByText("Correto! Si (B).")).toBeVisible();
  await expect(getAnswerInput(page)).not.toBeEditable();

  const nextButton = page.getByRole("button", { name: "Próxima" });
  await expect(nextButton).toBeVisible();
  await expect(nextButton).toBeFocused();

  await fixNextQuestion(page);
  await nextButton.click();

  await expect(page.getByText("Qual nota vem depois de B?")).toBeVisible();
  await expect(getAnswerInput(page)).toBeEditable();
  await expect(getAnswerInput(page)).toHaveValue("");
  await expect(page.getByRole("status")).toBeHidden();

  await getAnswerInput(page).fill("C");
  await page.getByRole("button", { name: "Responder" }).click();
  await expect(page.getByRole("status")).toHaveText("Correto! Dó (C).");
});
