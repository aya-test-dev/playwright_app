import { test, expect } from '@playwright/test';
import { LOGIN_PAGE_URL, STORAGE_STATE_PATH } from '../utils/constants';

test.describe("todo application", () => {
  test.use({
    storageState: STORAGE_STATE_PATH,
  });

  test.beforeEach("open the website and login", async ({ page }) => {
    await page.goto(LOGIN_PAGE_URL);
  });

  test("adding item and checkin if checked item or not", async ({ page }) => {
    await page.locator('[data-testid="add"]').click();
    await page.locator('[data-testid="new-todo"]').fill("playwright course");
    await page.locator('[data-testid="submit-newTask"]').click();
    await page.locator('[data-testid="complete-task"]').nth(0).click();
    const item = page.locator('[data-testid="todo-item"]').nth(0);
    await expect(item).toHaveCSS("background-color", "rgb(33, 76, 97)");
  });

  test("checking welcome message is displayed or not", async ({ page }) => {
    const welcomeMessage = page.locator('[data-testid="welcome"]');
    await expect(welcomeMessage).toBeVisible();
  });
});
