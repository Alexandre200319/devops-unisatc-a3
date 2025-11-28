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
    test(`can create author as ${user.role}`, async ({ page }) => {
        await page.goto('/admin');

        // login
        await page.locator('input[name="email"]').fill(user.email);
        await page.locator('input[name="password"]').fill('welcomeToStrapi123');
        await page.getByRole('button', { name: 'Login' }).click();

        await page.getByRole('link', { name: 'Content Manager' }).click();
        await page.getByRole('link', { name: 'Autor' }).click();
        await page.getByText('Create new entry').first().click();

        const authorName = `John Doe ${user.role}`;
        const authorEmail = `john.doe.${user.role}@strapi.io`;

        await page.getByLabel('Nome').fill(authorName);
        await page.getByLabel('Email').fill(authorEmail);
        await page.getByRole('button', { name: 'Save' }).click();

        await expect(page.getByText(authorName)).toBeVisible();
    });
}
