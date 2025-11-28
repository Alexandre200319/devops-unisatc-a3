import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Strapi/);
});

test('can create author', async ({ page }) => {
  await page.goto('/admin');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Strapi/);

  // create a new author
  await page.getByRole('link', { name: 'Content' }).click();
  await page.getByRole('link', { name: 'Author' }).click();
  await page.getByRole('link', { name: 'Create new entry' }).click();
  await page.getByLabel('name').fill('John Doe');
  await page.getByLabel('email').fill('jondoe@strapi.io');
  await page.getByRole('button', { name: 'Save' }).click();

  // check if the author was created
  await expect(page.getByText('John Doe')).toBeVisible();
});
