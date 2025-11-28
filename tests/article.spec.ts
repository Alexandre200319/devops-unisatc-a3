import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Strapi/);
});

test('can create article', async ({ page }) => {
  await page.goto('/admin');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Strapi/);

  // create a new article
  await page.getByRole('link', { name: 'Content' }).click();
  await page.getByRole('link', { name: 'Artigo' }).click();
  await page.getByRole('link', { name: 'Create new entry' }).click();
  await page.getByLabel('title').fill('My new article');
  await page.getByLabel('description').fill('This is a description');

  // Select an author
  await page.locator('input[placeholder="Select or enter a value"]').first().click();
  await page.getByText('John Doe').click();

    // Select a category
  await page.locator('input[placeholder="Select or enter a value"]').last().click();
  await page.getByRole('option', { name: 'Technology' }).first().click();


  await page.getByRole('button', { name: 'Save' }).click();

  // check if the article was created
  await expect(page.getByText('My new article')).toBeVisible();
});
