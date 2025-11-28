import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
    await page.goto('/');

    // Expect a title "to contain" a substring.
    await expect(page).toHaveTitle(/Strapi/);
});

const users = [
    { email: 'author@satc.edu.br', role: 'author' },
    { email: 'editor@satc.edu.br', role: 'editor' },
    { email: 'admin@satc.edu.br', role: 'admin' },
];

for (const user of users) {
    test(`can create article as ${user.role}`, async ({ page }) => {
        await page.goto('/admin');

        // login
        await page.locator('input[name="email"]').fill(user.email);
        await page.locator('input[name="password"]').fill('welcomeToStrapi123');
        await page.getByRole('button', { name: 'Login' }).click();

        await page.getByRole('link', { name: 'Content Manager' }).click();
        await page.getByRole('link', { name: 'Artigo' }).click();
        await page.getByText('Create new entry').first().click();

        const articleTitle = `My new article by ${user.role}`;
        await page.getByLabel('title').fill(articleTitle);
        await page.getByLabel('description').fill('This is a description');

        // Select an author
        await page.locator('input[placeholder="Select or enter a value"]').first().click();
        await page.getByText('John Doe').click();

        // Select a category
        await page.locator('input[placeholder="Select or enter a value"]').last().click();
        await page.getByRole('option', { name: 'Technology' }).first().click();

        await page.getByRole('button', { name: 'Save' }).click();

        // check if the article was created
        await expect(page.getByText(articleTitle)).toBeVisible();
    });
}
