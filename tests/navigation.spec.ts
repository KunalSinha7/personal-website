import { test, expect } from '@playwright/test';

test.describe('Personal Website Navigation & Interactive Flows', () => {
  test('navigates across Home, Work, and Education via CTAs and header with active route state', async ({
    page,
  }) => {
    await page.goto('/');

    await expect(page.locator('h1')).toContainText('Kunal');
    await expect(page.locator('header a[aria-current="page"]')).toContainText('01 Home');

    await page.getByRole('link', { name: 'WORK EXPERIENCE' }).click();
    await expect(page).toHaveURL('/work');
    await expect(page.locator('h1')).toContainText('Work Experience');
    await expect(page.locator('header a[aria-current="page"]')).toContainText('02 Work');

    await page.getByRole('link', { name: '03 Education' }).click();
    await expect(page).toHaveURL('/education');
    await expect(page.locator('h1')).toContainText('Education');
    await expect(page.locator('header a[aria-current="page"]')).toContainText('03 Education');

    await page.getByRole('link', { name: '01 Home' }).click();
    await expect(page).toHaveURL('/');
  });

  test('redirects /home permanently to /', async ({ page }) => {
    await page.goto('/home');
    await expect(page).toHaveURL('/');
    await expect(page.locator('h1')).toContainText('Kunal');
  });

  test('filters Work Experience timeline tabs and shows award recognition', async ({ page }) => {
    await page.goto('/work');

    await expect(page.getByText('CarGurus "We are collaborative" Award')).toBeVisible();
    await expect(page.getByRole('heading', { level: 2, name: 'Cerner Corporation' })).toBeVisible();

    await page.getByRole('tab', { name: 'CARGURUS' }).click();
    await expect(
      page.getByRole('heading', { level: 2, name: 'Cerner Corporation' })
    ).not.toBeVisible();
    await expect(page.getByRole('heading', { level: 2, name: 'CarGurus' })).toBeVisible();

    await page.getByRole('tab', { name: 'INTERNSHIPS' }).click();
    await expect(page.getByRole('heading', { level: 2, name: 'CarGurus' })).not.toBeVisible();
    await expect(page.getByRole('heading', { level: 2, name: 'Cerner Corporation' })).toBeVisible();

    await page.getByRole('tab', { name: 'ALL' }).click();
    await expect(page.getByRole('heading', { level: 2, name: 'CarGurus' })).toBeVisible();
    await expect(page.getByRole('heading', { level: 2, name: 'Cerner Corporation' })).toBeVisible();
  });

  test('toggles Education coursework accordion sections', async ({ page }) => {
    await page.goto('/education');

    await expect(page.getByText('CS 18000')).toBeVisible();
    await expect(page.getByText('MA 26500')).not.toBeVisible();

    await page.getByRole('button', { name: /Mathematics, Science & Electives/i }).click();
    await expect(page.getByText('MA 26500')).toBeVisible();
  });

  test('opens and closes the photo lightbox with Escape on Home', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('button', { name: /Open photo: Granada, Spain/i }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText('Granada, Spain');

    await page.keyboard.press('Escape');
    await expect(dialog).not.toBeVisible();
  });

  test('renders a working footer with accessible social links', async ({ page }) => {
    await page.goto('/');
    const footer = page.locator('footer');
    await expect(footer).toBeVisible();

    const githubLink = page.locator('footer a[aria-label="GitHub"]');
    await expect(githubLink).toHaveAttribute('href', 'https://github.com/KunalSinha7/');
  });
});
