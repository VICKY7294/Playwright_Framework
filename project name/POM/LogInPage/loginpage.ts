import { Locator, Page } from "@playwright/test";

export class LogInPage{
    readonly page:Page;

     

    constructor(page:Page){
        this.page=page; 
    }
}