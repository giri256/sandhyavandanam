const { test, expect } = require('@playwright/test');
const path = require('path');

test('verify header quick links', async ({ page }) => {
  const filePath = `file://${path.resolve('index.html')}`;
  await page.goto(filePath);

  // Set viewport to desktop
  await page.setViewportSize({ width: 1280, height: 800 });

  // Verify buttons in the header are visible
  const sankalpaBtn = page.locator('.h-quick button:has-text("సంకల్పం")');
  const suBtn = page.locator('.h-quick button:has-text("సూర్యోపస్థానం")');

  await expect(sankalpaBtn).toBeVisible();
  await expect(suBtn).toBeVisible();

  // Verify scroll for Sankalpam
  await sankalpaBtn.click();
  await page.waitForTimeout(1500);
  const sankalpaSection = page.locator('#step-sankalpa');
  const sankalpaBox = await sankalpaSection.boundingBox();
  expect(sankalpaBox.y).toBeLessThanOrEqual(100);

  // Verify scroll for Suryopasthanam
  await suBtn.click();
  await page.waitForTimeout(1500);
  const suSection = page.locator('#step-su');
  const suBox = await suSection.boundingBox();
  expect(suBox.y).toBeLessThanOrEqual(100);

  // Capture screenshot
  await page.screenshot({ path: 'header_verification.png' });
});

test('verify header links are hidden on small screens', async ({ page }) => {
  const filePath = `file://${path.resolve('index.html')}`;
  await page.goto(filePath);

  // Set viewport to a size where header links should be hidden (< 1050px)
  await page.setViewportSize({ width: 1000, height: 800 });

  const quickLinksContainer = page.locator('.h-quick');
  await expect(quickLinksContainer).toBeHidden();
});
