import { expect, test } from "@playwright/test";

test("live chat widget opens with keyboard and streams a local reply", async ({
  page,
}) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");

  const launcher = page.getByRole("button", { name: "Open CALO assistant" });
  await expect(launcher).toBeVisible();
  await launcher.click();
  const dialog = page.getByRole("dialog", { name: "CALO Live Assistant" });
  await expect(dialog).toBeVisible({ timeout: 10_000 });

  // Keyboard toggle: close with Escape, reopen with Control+K on the focused launcher.
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await page.keyboard.press("Control+k");
  await expect(dialog).toBeVisible({ timeout: 10_000 });

  // Persona fallback: the local guest lane always has calo-kilat available.
  await expect(dialog.getByRole("group", { name: "Persona" })).toBeVisible();

  await page.route("**/api/calo/v1/chat/completions", async (route) => {
    await new Promise((r) => setTimeout(r, 300));
    await route.fulfill({
      status: 200,
      contentType: "text/event-stream",
      body:
        'data: {"choices":[{"delta":{"content":"local "}}]}\n\n' +
        'data: {"choices":[{"delta":{"content":"reply"}}]}\n\n' +
        "data: [DONE]\n\n",
    });
  });

  await dialog.getByRole("textbox").fill("hello from keyless e2e");
  await dialog.getByRole("button", { name: "Send message" }).click();

  await expect(
    dialog.getByRole("button", { name: "Stop generating" }),
  ).toBeVisible({ timeout: 5_000 });
  await expect(dialog.getByRole("log")).toContainText("local reply", {
    timeout: 10_000,
  });
  await expect(
    dialog.getByRole("button", { name: "Stop generating" }),
  ).toBeHidden();

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("live chat shows retry after an upstream error", async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.getByRole("button", { name: "Open CALO assistant" }).click();
  const dialog = page.getByRole("dialog", { name: "CALO Live Assistant" });
  await expect(dialog).toBeVisible({ timeout: 10_000 });

  await page.route("**/api/calo/v1/chat/completions", (route) =>
    route.fulfill({
      status: 503,
      contentType: "application/json",
      body: '{"error":{"message":"busy"}}',
    }),
  );

  await dialog.getByRole("textbox").fill("trigger local error");
  await dialog.getByRole("button", { name: "Send message" }).click();

  await expect(dialog.getByRole("log")).toContainText("busy", {
    timeout: 10_000,
  });
  await expect(dialog.getByRole("button", { name: "Retry" })).toBeVisible();
});
