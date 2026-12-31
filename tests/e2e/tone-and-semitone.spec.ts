import { expect, type Page, test } from "@playwright/test";

const exercisePath = "/notas/tom-ou-semitom";
const firstQuestion = "Qual nota está 1 semitom acima de Fá?";
const nextQuestion = "Qual nota está 1 tom abaixo de B?";
const questionPattern =
  /^Qual nota está (1 semitom|1 tom) (acima|abaixo) de .+\?$/u;

async function openWithQuestionAboveF(page: Page) {
  await page.addInitScript(() => {
    Math.random = () => 0.45;
  });
  await page.goto(exercisePath);
  await expect(page.getByText(firstQuestion, { exact: true })).toBeVisible();
}

async function fixNextQuestion(page: Page) {
  await page.evaluate(() => {
    Math.random = () => 0.99;
  });
}

function getAnswerInput(page: Page) {
  return page.getByRole("textbox", { name: "Sua resposta" });
}

async function submitAnswer(page: Page, answer: string) {
  await getAnswerInput(page).fill(answer);
  await page.getByRole("button", { name: "Responder" }).click();
}

test("mostra o título do exercício e volta para a lista de notas", async ({
  page,
}) => {
  await page.goto(exercisePath);

  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Suba ou desça semitons",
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

test("sorteia perguntas de tom e semitom acima e abaixo", async ({ page }) => {
  await page.goto(exercisePath);

  const distances = new Set<string>();
  const directions = new Set<string>();
  const question = page.getByText(questionPattern);
  const maxDraws = 20;
  let drawCount = 0;

  while (drawCount < maxDraws) {
    if (drawCount > 0) await page.reload();

    await expect(question).toBeVisible();
    const text = await question.innerText();
    const match = text.match(questionPattern);
    if (!match) throw new Error(`Pergunta inesperada: ${text}`);

    distances.add(match[1]);
    directions.add(match[2]);
    drawCount += 1;
    if (distances.size === 2 && directions.size === 2) break;
  }

  console.log(`Sorteios de tom e semitom observados: ${drawCount}`);
  expect(distances).toEqual(new Set(["1 semitom", "1 tom"]));
  expect(directions).toEqual(new Set(["acima", "abaixo"]));
  await expect(getAnswerInput(page)).toBeEditable();
  await expect(getAnswerInput(page)).toHaveValue("");
  await expect(page.getByRole("button", { name: "Responder" })).toBeEnabled();
});

test("avisa quando a resposta digitada não é uma nota", async ({ page }) => {
  await openWithQuestionAboveF(page);
  await submitAnswer(page, "xyz");

  await expect(page.getByRole("status")).toHaveText(
    "Ops, essa não parece ser uma nota aceita. Confira o que você digitou.",
  );
  await expect(getAnswerInput(page)).toBeEditable();
  await expect(page.getByRole("button", { name: "Responder" })).toBeEnabled();
  await expect(page.getByRole("button", { name: "Ver resposta" })).toBeHidden();
  await expect(page.getByRole("button", { name: "Próxima" })).toBeHidden();
});

test("aceita a cifra preferida com bemol", async ({ page }) => {
  await openWithQuestionAboveF(page);
  await submitAnswer(page, "Gb");

  await expect(page.getByRole("status")).toHaveText(
    "Correto! Solb (Gb) ou Fá# (F#).",
  );
});

test("aceita a cifra enarmônica na segunda tentativa e avança ao acertar", async ({
  page,
}) => {
  await openWithQuestionAboveF(page);
  await submitAnswer(page, "Fá");

  await expect(page.getByRole("status")).toHaveText(
    "Resposta incorreta. Tente outra vez ou veja a resposta.",
  );
  await expect(getAnswerInput(page)).toBeEditable();
  await expect(
    page.getByRole("button", { name: "Ver resposta" }),
  ).toBeVisible();
  await expect(page.getByRole("button", { name: "Próxima" })).toBeHidden();

  await submitAnswer(page, "F#");
  await expect(page.getByRole("status")).toHaveText(
    "Correto! Solb (Gb) ou Fá# (F#).",
  );
  await expect(getAnswerInput(page)).not.toBeEditable();

  const nextButton = page.getByRole("button", { name: "Próxima" });
  await expect(nextButton).toBeFocused();
  await fixNextQuestion(page);
  await nextButton.click();

  await expect(page.getByText(nextQuestion, { exact: true })).toBeVisible();
  await expect(getAnswerInput(page)).toBeEditable();
  await expect(getAnswerInput(page)).toHaveValue("");
  await expect(page.getByRole("status")).toBeHidden();

  await getAnswerInput(page).fill("  lá ");
  await expect(getAnswerInput(page)).toHaveValue("Lá");
  await page.getByRole("button", { name: "Responder" }).click();
  await expect(page.getByRole("status")).toHaveText("Correto! Lá (A).");
});

test("revela as duas grafias, foca Próxima e permite avançar", async ({
  page,
}) => {
  await openWithQuestionAboveF(page);
  await submitAnswer(page, "Fá");
  await page.getByRole("button", { name: "Ver resposta" }).click();

  await expect(page.getByRole("status")).toHaveText(
    "Resposta esperada: Solb (Gb) ou Fá# (F#)",
  );
  await expect(getAnswerInput(page)).not.toBeEditable();
  await expect(page.getByRole("button", { name: "Responder" })).toBeHidden();
  await expect(page.getByRole("button", { name: "Ver resposta" })).toBeHidden();

  const nextButton = page.getByRole("button", { name: "Próxima" });
  await expect(nextButton).toBeFocused();
  await fixNextQuestion(page);
  await nextButton.click();

  await expect(page.getByText(nextQuestion, { exact: true })).toBeVisible();
  await expect(getAnswerInput(page)).toBeEditable();
  await expect(getAnswerInput(page)).toHaveValue("");
  await expect(page.getByRole("status")).toBeHidden();
  await expect(page.getByRole("button", { name: "Responder" })).toBeEnabled();
});
