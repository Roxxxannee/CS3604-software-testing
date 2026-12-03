import { expect, test } from '@playwright/test';
import { addPassenger, button, entry, field, login, passengerPage, row, search, text } from '../../baseline/helpers';

test('BB-01 rejects an impossible birthday while accepting a real leap day', async ({ page }) => {
  await entry(page);
  await login(page, 'passenger_manager_user');
  await passengerPage(page);
  await addPassenger(page, 'Leap Day Control', 'R26080101', { birth: '2000-02-29' });
  await text(page, 'Passenger added successfully.');
  await expect(row(page, 'R26080101')).toBeVisible();

  await addPassenger(page, 'Invalid Leap Day', 'R26080102', { birth: '2001-02-29' }, false);
  const dialog = page.getByRole('dialog', { name: 'Add new passengers', exact: true });
  await expect.soft(dialog, 'Invalid dates keep the Add new passengers dialog open').toBeVisible();
  await page.reload();
  await expect(row(page, 'R26080101')).toBeVisible();
  await expect(row(page, 'R26080102'), 'Invalid birthdays do not create a durable passenger').toHaveCount(0);
});

test('WB-01 a delayed older search cannot replace the latest train results', async ({ page }) => {
  const oldDate = '2026-07-21';
  const newDate = '2026-07-22';
  let activateHold!: () => void;
  const held = new Promise<void>(resolve => { activateHold = resolve; });
  let releaseResponse!: () => void;
  const release = new Promise<void>(resolve => { releaseResponse = resolve; });
  let intercepted = false;

  await page.route('**/api', async route => {
    const payload = route.request().postDataJSON();
    if (intercepted || payload?.action !== 'search' || payload.data.date !== oldDate) {
      await route.continue();
      return;
    }
    intercepted = true;
    const response = await route.fetch();
    activateHold();
    await release;
    await route.fulfill({ response });
  });

  try {
    await entry(page);
    await page.getByPlaceholder('From', { exact: true }).fill('shang');
    await button(page, 'Shanghai (上海)').click();
    await page.getByPlaceholder('To', { exact: true }).fill('bei');
    await button(page, 'Beijing (北京)').click();
    await field(page, 'Date').click();
    await button(page, oldDate).click();
    await button(page, 'Search').click();
    await held;

    await page.goBack();
    await search(page, 'Shanghai', 'Beijing', newDate);
    await expect(field(page, 'Date')).toHaveValue(newDate);
    await expect(row(page, 'G2002')).toBeVisible();

    const oldSearch = page.waitForResponse(response => {
      const request = response.request();
      if (new URL(response.url()).pathname !== '/api' || request.method() !== 'POST') return false;
      const payload = request.postDataJSON();
      return payload?.action === 'search' && payload.data.date === oldDate;
    });
    releaseResponse();
    const response = await oldSearch;
    expect((await response.json()).date).toBe(oldDate);
    // Give the page's response handler a rendering turn after the old response arrives.
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));

    await expect(page).toHaveURL(/date=2026-07-22$/);
    console.log('URL after the delayed response:', page.url());
    console.log('Displayed date:', await field(page, 'Date').inputValue(), '| G2002 rows:', await row(page, 'G2002').count());
    await expect.soft(field(page, 'Date')).toHaveValue(newDate);
    await expect(row(page, 'G2002')).toBeVisible();
  } finally {
    releaseResponse();
  }
});
