import { test, expect } from "./fixtures";

test.describe("/apps/task-manager", () => {
  test.beforeEach(async ({ page }) => {
    // Never hit a real AuthSaas instance: answer any API call with a 401 envelope.
    await page.route("**/api/v1/**", (route) =>
      route.fulfill({
        status: 401,
        contentType: "application/json",
        body: JSON.stringify({ success: false, error: "Invalid credentials" }),
      }),
    );
  });

  test("loads the sign-in screen without crashing", async ({ page, errors }) => {
    await page.goto("/apps/task-manager");
    await expect(page.getByRole("heading", { name: "TaskFlow" })).toBeVisible();
    await expect(page.getByPlaceholder("Email")).toBeVisible();
    await expect(page.getByPlaceholder("Password")).toBeVisible();
    await expect(page.getByRole("button", { name: "Sign in" })).toBeVisible();
    expect(errors).toEqual([]);
  });

  test("failed login shows an error from the mocked API", async ({ page }) => {
    await page.goto("/apps/task-manager");
    await page.getByPlaceholder("Email").fill("user@example.com");
    await page.getByPlaceholder("Password").fill("password123");
    await page.getByRole("button", { name: "Sign in" }).click();
    await expect(page.getByText("Invalid credentials")).toBeVisible();
  });
});
