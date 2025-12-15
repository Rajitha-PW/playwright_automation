const { test, expect } = require('@playwright/test');

test('client application automation', async ({ page }) => {
  const productName = 'ZARA COAT 3';
  const products = page.locator(".card-body");
  await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
  // await page.goto("https://service-sit.gloryglobalsolutions.com/case-creation");
  await page.locator("#userEmail").fill("rajitha007@mailinator.com");
  await page.locator("#userPassword").fill("Test@123");
  await page.locator("[value='Login']").click();
  await page.waitForLoadState('networkidle');
  await page.locator(".card-body b").first().waitFor();
  const titles = await page.locator(".card-body b").allTextContents();
  // console.log(titles);
  const count = await products.count();
  for (let i = 0; i < count; i++) {
    if (await products.nth(i).locator("b").textContent() === productName) {
      //Add the product to cart
      await products.nth(i).locator("text=  Add To Cart").click();
      break;
    }
  }
  await page.locator("[routerlink*='cart']").click();
  await page.locator("div li").first().waitFor();
  const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
  expect(bool).toBeTruthy();
  await page.locator("[type='button']").last().click();
  // await page.locator(".form-group").pressSequentially("ind");
  await page.getByPlaceholder('Select Country').pressSequentially("ind", { delay: 150 })

  const dropdown = page.locator(".ta-results");
  await dropdown.waitFor();

  const optionsCount = await dropdown.locator("button").count();
  for (let i = 0; i < optionsCount; ++i) {
    const text = await dropdown.locator("button").nth(i).textContent();
    if (text.trim() === "India") {
      dropdown.locator("button").nth(i).click();
      break;
    }

  }

  const placeorder = page.locator(".actions a");
  await placeorder.click();
  // -> Validate thank you msg
  await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
  // -> print order id
  const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
  //  console.log(orderId);

  //Orders validations:
  await page.locator("button[routerlink='/dashboard/myorders']").click();
  await page.pause();

  const order_table = page.locator("tbody tr");
  const row_count = await order_table.count();

  for (let i = 0; i < row_count; ++i) {
    const currentorderId = await order_table.nth(i).locator("th").textContent();
    // console.log(orderId.trim() === currentorderId.trim())
    if (orderId.includes(currentorderId)) {
      console.log("originalId is", orderId);
      console.log("currentorderId is ", currentorderId);
      await order_table.nth(i).locator("button").first().click();
      break;
    }
    else {
      console.log('else block')
    }

  }

  //await page.pause();


})

