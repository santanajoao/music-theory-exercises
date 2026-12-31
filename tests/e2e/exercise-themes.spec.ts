import { expect, test } from "@playwright/test";

const themes = [
  { name: "Notas", path: "/notas" },
  { name: "Acordes", path: "/acordes" },
];

for (const { name, path } of themes) {
  test(`abre a lista de exercícios de ${name} pela tela inicial`, async ({
    page,
  }) => {
    await page.goto("/");

    const themeLink = page.getByRole("link", {
      name: new RegExp(`^${name}\\b`),
    });
    await themeLink.click();

    await expect(page).toHaveURL(path);
    await expect(
      page.getByRole("heading", { level: 1, name, exact: true }),
    ).toBeVisible();
  });
}
