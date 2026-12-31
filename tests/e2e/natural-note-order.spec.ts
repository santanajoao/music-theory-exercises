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

async function answerIncorrectly(page: Page) {
  await getAnswerInput(page).fill("Dó");
  await page.getByRole("button", { name: "Responder" }).click();
}

test.beforeEach(async ({ page }) => {
  await page.goto("/notas/nota-antes-ou-depois");
  await readQuestion(page);
});

test("exibe o título e o link para voltar à lista de notas", async ({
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

test("exibe a pergunta e o formulário pronto para responder", async ({
  page,
}) => {
  const { direction } = await readQuestion(page);
  const directionLabel = direction === "antes" ? "Antes" : "Depois";
  await expect(page.getByText(directionLabel, { exact: true })).toBeVisible();
  await expect(getAnswerInput(page)).toBeVisible();
  await expect(getAnswerInput(page)).toBeEnabled();
  await expect(getAnswerInput(page)).toHaveValue("");
  await expect(page.getByRole("button", { name: "Responder" })).toBeEnabled();
  await expect(page.getByRole("status")).toHaveCount(0);
});

test("sorteia nota de referência e direção antes/depois", async ({ page }) => {
  const directions = new Set<string>();
  const references = new Set<string>();

  for (let attempt = 0; attempt < 15; attempt++) {
    const question = await readQuestion(page);
    directions.add(question.direction);
    references.add(question.reference);

    if (
      directions.has("antes") &&
      directions.has("depois") &&
      references.size >= 2
    ) {
      break;
    }

    if (attempt < 14) {
      await page.reload();
    }
  }

  expect(directions.has("antes")).toBe(true);
  expect(directions.has("depois")).toBe(true);
  expect(references.size).toBeGreaterThanOrEqual(2);
});

test("permite digitar no campo de resposta", async ({ page }) => {
  const input = getAnswerInput(page);
  await expect(input).toBeEnabled();
  await input.fill("  dó ");
  await expect(input).toHaveValue("Dó");
});

test("mostra mensagem quando o texto digitado não é uma nota", async ({
  page,
}) => {
  await getAnswerInput(page).fill("xyz");
  await page.getByRole("button", { name: "Responder" }).click();

  await expect(
    page.getByText(
      "Ops, essa não parece ser uma nota. Confira o que você digitou.",
    ),
  ).toBeVisible();
  await expect(getAnswerInput(page)).toBeEnabled();
  await expect(page.getByRole("button", { name: "Responder" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Próxima" })).toHaveCount(0);
});

test("mostra mensagem quando a nota digitada não é natural", async ({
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

test("mostra mensagem para resposta incorreta e oferece ver resposta", async ({
  page,
}) => {
  await fixQuestion(page);
  await answerIncorrectly(page);

  await expect(
    page.getByText("Resposta incorreta. Tente outra vez ou veja a resposta."),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Ver resposta" }),
  ).toBeVisible();
  await expect(getAnswerInput(page)).toBeEnabled();
  await expect(page.getByRole("button", { name: "Responder" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Próxima" })).toHaveCount(0);
});

test("revela a resposta esperada ao clicar em ver resposta", async ({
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
});

test("aceita a resposta correta, foca próxima e limpa a questão ao avançar", async ({
  page,
}) => {
  await fixQuestion(page);
  await getAnswerInput(page).fill("Si");
  await page.getByRole("button", { name: "Responder" }).click();

  await expect(page.getByText("Correto! Si (B).")).toBeVisible();
  await expect(getAnswerInput(page)).not.toBeEditable();

  const nextButton = page.getByRole("button", { name: "Próxima" });
  await expect(nextButton).toBeVisible();
  await expect(nextButton).toBeFocused();

  await nextButton.click();
  await expect(getAnswerInput(page)).toBeEditable();
  await expect(getAnswerInput(page)).toHaveValue("");
  await expect(page.getByText("Correto! Si (B).")).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Responder" })).toBeVisible();
  await expect(page.getByText("Qual nota vem antes de Dó?")).toBeVisible();
});
