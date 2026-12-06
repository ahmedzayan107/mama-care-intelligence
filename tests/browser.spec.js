const {test,expect}=require('@playwright/test');
test('demo isolation and daily observation persistence',async({page})=>{
await page.goto('http://localhost:8000/intelligence.html');
await page.locator('#demo').click();
await expect(page.locator('#status')).toContainText('40 days');
await expect(page.locator('#results tr')).toHaveCount(8);
await page.locator('#lag').selectOption('2');
await page.locator('#real').click();
await expect(page.locator('#status')).toContainText('0 days');
await page.locator('[name=date]').fill('2026-01-01');
await page.locator('[name=pain]').fill('4');
await page.locator('#entry button').click();
await expect(page.locator('#status')).toContainText('1 days');
await page.reload();
await expect(page.locator('#status')).toContainText('1 days');
});
test('journal review and CSV import',async({page})=>{
await page.goto('http://localhost:8000/intelligence.html');
await page.locator('#journal').fill('نمت ٧ ساعات، ألم ٤/١٠');
await page.locator('#extract').click();
await page.locator('#apply').click();
await expect(page.locator('[name=sleep]')).toHaveValue('7');
await expect(page.locator('[name=pain]')).toHaveValue('4');
await page.locator('#import').setInputFiles({name:'daily.csv',mimeType:'text/csv',buffer:Buffer.from('date,sleep,pain\n2026-01-01,7,4\n2026-01-02,8,2')});
await expect(page.locator('#status')).toContainText('2 days');
});
