
import { Page, Locator } from "@playwright/test";
import { FillOptions, defaultFillOptions } from "./baseOptions";

export class BaseClass {


  readonly page: Page; 
  constructor(page: Page) {

    this.page = page;
  }

  // /**
  //  * Method to fill value for specified input field/textarea
  //  * @param {Locator} locator - Locator of textarea to be filled
  //  * @param {string} value - Value to be filled
  //  * @param {FillOptions} option - Default options for filling the text
  //  */

  async fill(
    locator: Locator,
    value: string,
    option: FillOptions = defaultFillOptions,
  ) {
    console.log(`Value is ${value} filled for ${locator}`);
    try {
      await locator.fill(value);
      await locator.click();
    } catch (e) {
    
      throw new Error(`Error occured while filling ${locator}`);
    }
  }

  async click(locator: Locator, dispatchEvent = false) {
    try {
      if (!dispatchEvent) {
        await locator.waitFor({ state: "visible" });
        await locator.click();
      } else {
        await locator.dispatchEvent("click");
      }
    } catch (e) {
      throw new Error(`Error occured while clicking selector ${locator}`);
    }
  }

  async clickElementIsVisible(locator: Locator) {
        let result : boolean;
            result = await locator.isVisible();
            
}
}
