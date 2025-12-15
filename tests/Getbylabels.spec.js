const{test,expect} = require('playwright/test');

test('Test the angular site using getbylabels', async({page})=> {

    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    // await page.getByLabel("Name").fill("Rajitha");
    // await page.getByLabel("Email").fill("rajitha009@mailinator.com");
    await page.getByLabel("Password").fill("abc@123");
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Employed").check();
    await page.getByLabel("Gender").selectOption("Female");
    await page.getByRole("button", {name: 'Submit'}).click();
    await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
    await page.getByRole("link",{name: 'Shop'}).click();
    await page.locator("app-card").filter({hasText:"Nokia Edge"}).getByRole("button",{name: 'Add'}).click();
    await page.pause();
    

} )