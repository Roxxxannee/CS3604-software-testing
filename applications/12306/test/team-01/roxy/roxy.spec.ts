import { test, expect, type Page } from '@playwright/test';
import {
  addPassenger, booking, button, entry, field, fillDates, link, login, orders,
  passengerPage, region, row, text,
} from '../../baseline/helpers';

const travelDate = '2026-07-22';

async function payForBusinessSeat(page: Page, train: string, name: string, passport: string) {
  await passengerPage(page);
  await addPassenger(page, name, passport, {
    expiration: '2027-12-31',
    birth: '2000-01-15',
    gender: 'Female',
    email: 'passenger@example.com',
    mobile: '13800000040',
  });
  await booking(page, '', true, travelDate, train);
  await page.getByRole('checkbox', { name, exact: true }).check();
  const passengers = page.getByRole('table', { name: 'Booking passengers', exact: true });
  await field(row(passengers, passport), 'Ticket class').selectOption({ label: 'Business-class seat' });
  await button(page, 'Place order').click();
  const confirmation = page.getByRole('dialog', { name: 'Please confirm the following information.' });
  await button(confirmation, 'Confirm').click();
  const details = region(page, 'Order details');
  await expect(details).toContainText(passport);
  await expect(details).toContainText('￥1870.00');
  await button(page, 'Pay').click();
  await text(page, 'Payment successful.');
}

test('R01: a saved surname with an apostrophe finds the paid order', async ({ page }) => {
  const passenger = "Maya O'Neil";
  await entry(page);
  await login(page, 'orders_upcoming_user');
  await payForBusinessSeat(page, 'G1001', passenger, 'R20267601');
  await orders(page, 'Upcoming trips');

  const noOrders = page.getByRole('img', { name: 'No orders', exact: true });
  await fillDates(page, travelDate, travelDate, 'Z9999');
  await expect(noOrders).toBeVisible();
  await fillDates(page, travelDate, travelDate, 'Neil');
  await expect(row(page, 'G1001')).toContainText(passenger);
  await fillDates(page, travelDate, travelDate, 'Z9999');
  await expect(noOrders).toBeVisible();

  await fillDates(page, travelDate, travelDate, "O'Neil");
  await expect.soft(page.getByText('Please enter a valid search condition.', { exact: true })).toHaveCount(0);
  await expect(row(page, 'G1001')).toContainText(passenger);
});

test('R02: a trip found by a new search has a complete refund preview', async ({ page, context }) => {
  await entry(page);
  await login(page, 'orders_refund_user');
  await orders(page, 'Upcoming trips');
  await expect(page.getByRole('img', { name: 'No orders', exact: true })).toBeVisible();

  const refundDetails = /G2002[\s\S]*Departure date:\s*2026-07-22[\s\S]*Refund amount:\s*￥1870\.00/;
  const secondTab = await context.newPage();
  await entry(secondTab);
  await payForBusinessSeat(secondTab, 'G2002', 'Roxy Refund', 'R20267602');
  await orders(secondTab, 'Upcoming trips');
  await button(row(secondTab, 'G2002'), 'Refund').click();
  await expect(region(secondTab, 'Refund information')).toContainText(refundDetails);
  await secondTab.close();

  await fillDates(page, travelDate, travelDate, 'G2002');
  await expect(row(page, 'G2002')).toContainText('￥1870.00');
  await button(row(page, 'G2002'), 'Refund').click();
  await expect(region(page, 'Refund information')).toContainText(refundDetails);
});

test('R03: the same guide link returns to its question after scrolling away', async ({ page }) => {
  await page.setViewportSize({ width: 1100, height: 600 });
  const category = 'Ticketing';
  const title = 'Where can I buy the ticket?';
  const question = page.getByRole('heading', { name: title, exact: true });
  const guideMenu = link(page.getByRole('navigation'), 'Travel guide');
  const guideQuestion = link(region(region(page, 'Travel guide categories'), category), title);

  await entry(page);
  await guideMenu.hover();
  await guideQuestion.click();
  await expect(question).toBeInViewport();
  await expect(page.getByRole('tab', { name: category, exact: true })).toHaveAttribute('aria-selected', 'true');

  await page.keyboard.press('Control+Home');
  await expect(question).not.toBeInViewport();
  await guideMenu.hover();
  await guideQuestion.click();
  await expect(question).toBeInViewport();
});
