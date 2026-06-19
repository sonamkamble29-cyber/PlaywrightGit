import {test, expect, Locator} from "@playwright/test";

test('Login website', async ({ page }) => {
await page.goto("https://www.saucedemo.com/");
await expect(page).toHaveTitle("Swag Labs");
await page.locator("#user-name").fill('standard_user');
await page.locator("#password").fill('secret_sauce');
await page.locator("#login-button").click();
});