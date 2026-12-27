import { expect, test } from "@playwright/test";

test("selecting a role synchronizes artwork, task and destination", async ({
  page,
}) => {
  await page.goto("/");
  const tabs = page.getByRole("tablist", { name: "Explore roles" });
  const panel = page.getByRole("tabpanel");
  await tabs
    .getByRole("tab", { name: /Detective/ })
    .press("ArrowRight", { timeout: 3000 });
  for (const role of ["tester", "developer", "reviewer", "detective"]) {
    await expect(panel.getByRole("link")).toHaveAttribute(
      "href",
      "#/lab/vanishing-cart/" + role,
    );
    await expect(
      page.getByRole("img", { name: /Illustration/ }),
    ).toHaveAttribute("src", "/roles/" + role + ".webp");
    await page.getByRole("button", { name: "Next role" }).click();
  }
  await page.getByRole("button", { name: "Previous role" }).click();
  await panel.getByRole("link").click();
  await expect(page).toHaveURL(/detective$/);
  await page.getByRole("link", { name: "Home", exact: true }).click();
  await expect(
    page
      .getByRole("navigation", { name: "Main" })
      .getByRole("link", { name: "Resume", exact: true }),
  ).toHaveAttribute("href", "#/lab/vanishing-cart/detective");
});

test("mobile navigation, filtered directory and recovery", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const menu = page.getByRole("button", { name: "Menu" });
  await menu.click({ timeout: 3000 });
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await menu.click();
  await page.getByRole("link", { name: "Labs", exact: true }).click();
  await expect(page).toHaveURL(/#\/labs$/);
  await page.getByRole("searchbox").fill("returning notebook");
  await expect(page.locator("article")).toHaveCount(1);
  await page.getByRole("button", { name: "Easy", exact: true }).click();
  await expect(page.locator("article")).toHaveCount(0);
  await page.getByRole("button", { name: "Reset filters" }).click();
  await expect(page.locator("article")).toHaveCount(6);
});
