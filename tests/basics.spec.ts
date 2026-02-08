import { test, expect } from '@playwright/test';
import { LOGIN_PAGE_URL, HOME_PAGE_URL, DEFAULT_TIMEOUT } from '../utils/constants';
const { EMAIL, PASSWORD } = process.env;

test.describe("loging", () => {
  test.beforeEach("open the website", async ({ page }) => {
    await page.goto(LOGIN_PAGE_URL);
  });

  test("should have the correct title", async ({ page }) => {
    const title = await page.title();
    await expect(page).toHaveTitle("QAcart Todo App - Login page");
  });

  test("should have the correct URL", async ({ page }) => {
    const url = page.url();
    await expect(page).toHaveURL(HOME_PAGE_URL);
  });

  test("should have the correct header", async ({ page }) => {
    const header = page.locator(".header");
    await expect(header).toHaveText("Login to Application");
  });

  test("fill the email by using ID", async ({ page }) => {
    const emailField = page.locator("#email");
    await emailField.fill(EMAIL!);
    await expect(emailField).toHaveValue(EMAIL!);
  });

  test("fill the password by using css", async ({ page }) => {
    const passwordfield = page.locator('[type="password"]');
    await passwordfield.fill(PASSWORD!);
    await expect(passwordfield).toHaveValue(PASSWORD!);
  });

  test("fill the password by using xpath", async ({ page }) => {
    const passwordfield = page.locator('//input[@name="password"]');
    await passwordfield.fill(PASSWORD!);
    await expect(passwordfield).toHaveValue(PASSWORD!);
  });

  test("click on login button", async ({ page }) => {
    await page.locator("#email").fill(EMAIL!);
    await page.locator('[type="password"]').fill(PASSWORD!);
    const loginButton = page.locator('button:has-text("Login")');
    await loginButton.waitFor({
      state: "visible",
      timeout: DEFAULT_TIMEOUT,
    });
    await loginButton.click();
    await expect(page).toHaveTitle("QAcart Todo App - Todos page");
  });
});
