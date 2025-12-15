const {test, expect} = require('@playwright/test');

test('Login functionality with valid crentials', async ({browser})=>
// browser is glober variables which are available across the project 
{
    // start new instance 
    const context = await browser.newContext();
    const page = await context.newPage();
   const cardTitles = page.locator(".card-body a");
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    await page.locator("#username").fill("rahulshettyacademy");
    await page.locator("[type='password']").fill("learning");
    await page.locator("//span[normalize-space()='User']").click();
    await page.locator("#okayBtn").click();
    const dropdown = await page.locator("select.form-control");
    await dropdown.selectOption("consult");
    await page.locator("[type='submit']").click();
    await expect(page).toHaveTitle("ProtoCommerce");
    // to retrive first rexord text, here 1st element is identify and then all the array of elements will print.
    // console.log(await cardTitles.first().textContent());
    // console.log(await cardTitles.nth(1).textContent());
    await page.waitForLoadState('networkidle');
    // await cardTitles.waitFor(); -- if .waitForLoadState() is not worked we can use this.
    const all_cardTitles = await cardTitles.allTextContents();
    console.log(all_cardTitles);
    await page.pause();
    
    
});
test('Login functionality with invalid crentials', async({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    await page.locator("#username").fill("rahulshettyacademy33");
    await page.locator("[type='password']").fill("learning");
    await page.locator("[type='submit']").click();
    console.log(await page.locator("[style*='block']").textContent());

})
