const {test,expect}=require('@playwright/test');
test('local assistant has no server configuration and handles unavailable GPU',async({page})=>{
await page.addInitScript(()=>Object.defineProperty(navigator,'gpu',{value:undefined,configurable:true}));
await page.goto('http://localhost:8000/assistant.html');
await expect(page.locator('#send')).toBeDisabled();
await expect(page.locator('#endpoint')).toHaveCount(0);
await page.locator('#load').click();
await expect(page.locator('#status')).toContainText('WebGPU unavailable');
await expect(page.locator('#load')).toBeEnabled();
await page.locator('#clear').click();
await expect(page.locator('#chat')).toContainText('Conversation cleared');
});
