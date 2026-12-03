import { expect, test } from '@playwright/test';
import {
  addPassenger, button, entry, field, login, passengerPage, row, search, section,
  text, trainIds,
} from '../../baseline/helpers';

test('BB-01 two keyboard activations toggle direct-train departure sorting', async ({ page }) => {
  await entry(page);
  await search(page, 'Shanghai', 'Beijing', '2026-07-21');

  const sort = button(page, 'Departure Time');
  const ascending = ['K1003', 'G1001', 'G1002'];
  const descending = [...ascending].reverse();
  await sort.click();
  await expect.poll(() => trainIds(page)).toEqual(ascending);
  await sort.click();
  await expect.poll(() => trainIds(page)).toEqual(descending);

  await page.reload();
  await sort.focus();
  await page.keyboard.press('Enter');
  await expect.poll(() => trainIds(page)).toEqual(ascending);
  await page.keyboard.press('Enter');
  console.log('BB-01 focus after second Enter:', await page.evaluate(() => document.activeElement?.tagName));
  console.log('BB-01 after second Enter:', await trainIds(page));
  await expect.poll(() => trainIds(page)).toEqual(descending);
});

test('WB-01 the selected region determines how a valid mobile number is interpreted', async ({ page }) => {
  await entry(page);
  await login(page, 'profile_mobile_update_user');
  await section(page, 'Personal', 'Verify mobile number');

  await field(page, 'Region code').selectOption({ label: '(+86)' });
  await field(page, 'new mobile number:').fill('13800000031');
  await field(page, 'Confirm your password:').fill('Password123!');
  await button(page, 'Determine').click();
  await text(page, 'Mobile number updated successfully.');
  await expect(page.locator('.old-mobile')).toContainText('(+86) 138****0031');

  // This is a local format fixture, with no calls or messages to the number.
  await field(page, 'Region code').selectOption({ label: '(+852)' });
  await field(page, 'new mobile number:').fill('55551234');
  await field(page, 'Confirm your password:').fill('Password123!');
  const update = page.waitForResponse(response => {
    const request = response.request();
    if (new URL(response.url()).pathname !== '/api' || request.method() !== 'POST') return false;
    const payload = request.postDataJSON();
    return payload?.action === 'update_mobile' && payload.data.new_mobile === '55551234';
  });
  await button(page, 'Determine').click();
  const response = await update;
  const body = await response.json();
  console.log('WB-01 +852 response:', response.status(), body.error ?? body.message);
  if (!response.ok()) await expect(page.locator('.inline-error')).toContainText(body.error);
  expect(response.status(), 'A correctly formatted number for the selected region is accepted').toBe(200);
  await page.reload();
  await expect(page.locator('.old-mobile')).toContainText('(+852)');
});

test('WB-02 selecting all cannot show a selection when only the protected holder matches', async ({ page }) => {
  await entry(page);
  await login(page, 'passenger_manager_user');
  await passengerPage(page);
  await addPassenger(page, 'Side Batch Control', 'R26080331');

  const query = field(page, 'Please enter passenger name');
  const searchButton = button(page, 'Search');
  const all = page.getByRole('checkbox', { name: 'All', exact: true });
  await query.fill('R26080331');
  await searchButton.click();
  await all.click();
  await expect(page.getByRole('checkbox', { name: 'Select R26080331', exact: true })).toBeChecked();

  await query.fill('P20260039');
  await searchButton.click();
  const holder = row(page, 'P20260039');
  await expect(holder).toBeVisible();
  await expect(holder.getByRole('checkbox')).toHaveCount(0);
  await expect(row(page, 'R26080331')).toHaveCount(0);
  await expect(all).not.toBeChecked();

  if (await all.isEnabled()) await all.click();
  console.log('WB-02 select all checked:', await all.isChecked());
  const batch = button(page, 'Batch deletion');
  if (await batch.isEnabled()) await batch.click();
  console.log('WB-02 batch message:', await page.locator('.passenger-error').innerText());
  await expect(all).not.toBeChecked();
});
