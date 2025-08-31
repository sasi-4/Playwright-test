import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://azqa.reloology.com/');
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('master@reloology.com');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Password' }).fill('P');
  await page.getByRole('textbox', { name: 'Password' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Password' }).fill('Password@12345');
  await page.getByRole('button', { name: 'LOG IN' }).click();
  await page.getByRole('button').filter({ hasText: 'Aezion - Relo Master Test' }).click();
  await page.getByRole('button').filter({ hasText: 'Aezion - Relo Master Test' }).click();
  await page.getByRole('link', { name: ' Logout' }).click();
});