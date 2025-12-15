const { test, expect } = require('@playwright/test');

test("Calender validations", async ({ page }) => {

    const monthNumber = "6";
    const date = "15";
    const year = "2027";

    const expectedList = [monthNumber, date, year];
    const calender_dropdown = page.locator(".react-date-picker");
    const month_select = page.locator(".react-calendar__navigation__label");

    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");
    await calender_dropdown.click();
    await month_select.click();
    await month_select.click();
    //select year
    await page.getByText(year).click();

    //select month
    await page.locator(".react-calendar__tile.react-calendar__year-view__months__month").nth(Number(monthNumber) - 1).click();

    //select date
    const calenderdays = page.locator(".react-calendar__month-view .react-calendar__month-view__days")
    await calenderdays.locator("button").nth(Number(date)).click();

    // // const expectedValue = `${date.padStart(2, "0")}/${monthNumber.padStart(2, "0")}/${year}`;
    // const expectedValue = `${monthNumber.padStart(2, "0")}/${date.padStart(2, "0")}/${year}`;
    const inputs = page.locator('.react-date-picker__inputGroup__input')

    for (let i = 0; i < expectedList.length; i++) {
        const value = await inputs.nth(i).inputValue();
        expect(value).toEqual(expectedList[i]);

    }

    await page.pause();







});