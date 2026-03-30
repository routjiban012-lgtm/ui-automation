import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('UI Login Test', async ({ page }) => {
  const login = new LoginPage(page);
  await login.navigate();
  await login.login('demo', 'demo');
  await expect(page).toHaveURL(/dashboard/);
});