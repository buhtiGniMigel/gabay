import { expect, test } from '@playwright/test';

const instance = process.env.GABAY_PDI_URL;
const studentSession = process.env.GABAY_STUDENT_STATE;
const facultySession = process.env.GABAY_FACULTY_STATE;

test.describe('student portal', () => {
  test.skip(!instance || !studentSession, 'Set GABAY_PDI_URL and GABAY_STUDENT_STATE for a fake student session.');
  test.use({ storageState: studentSession });
  test('student can find their support plan and request action', async ({ page }) => {
    await page.goto(new URL('/sp?id=x_2252533_gabay_support_plan', instance!).href);
    await expect(page.getByRole('heading', { name: 'Your support plan' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Ask for support' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Upload class records' })).toHaveCount(0);
    await expect(page.locator('.gabay-plan').getByText(/risk score|risk level/i)).toHaveCount(0);
  });
});

test.describe('faculty portal', () => {
  test.skip(!instance || !facultySession, 'Set GABAY_PDI_URL and GABAY_FACULTY_STATE for a fake faculty session.');
  test.use({ storageState: facultySession });
  test('faculty can find the class upload page and preview before applying records', async ({ page }) => {
    await page.goto(new URL('/sp?id=x_2252533_gabay_raise_concern', instance!).href);
    await page.getByRole('link', { name: 'Upload class records' }).click();
    await expect(page).toHaveURL(/id=x_2252533_gabay_upload/);
    await expect(page.getByRole('heading', { name: 'Upload class records' })).toBeVisible();
    await expect(page.getByLabel('File (.xlsx or .csv)')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Preview validation' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Upload', exact: true })).toBeVisible();
    await page.getByRole('link', { name: 'Raise a concern' }).click();
    await expect(page).toHaveURL(/id=x_2252533_gabay_raise_concern/);
  });
});
