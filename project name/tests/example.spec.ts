// // 1st class - 1st
// import {chromium,test} from "@playwright/test";

// test("Launch Browser", async()=> {
//     const browser = await chromium.launch();
//     const context = await browser.newContext();
//     const page = await context.newPage();
//     await page.goto("https://playwright.dev/docs/intro");
// })



// 3st class - page 23,Time 39.00

import { test} from "@playwright/test"; 
import { BaseClass} from "../src/utility/baseClass";

test("Sample", async({page})=>{
    await page.goto("https://www.flipkart.com/");
    const baseClass = new BaseClass(page);
    const locator = page.locator(`//label[text()="Enter Email/Mobile number"]//parent::div//input`);
    await baseClass.fill(locator,"hjaj");
    await page.waitForTimeout(5000);
})