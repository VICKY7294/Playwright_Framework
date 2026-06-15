
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({

    testDir:"./tests",    
    fullyParallel: false,
    // forbidOnly : !!process.env.CI,
    //  !!"true"=true 

    timeout: 60*10*1000,
    expect:{
        timeout:60000,
    },
    reporter:[['html',{open:"never"}]],
    use:{
        headless:true,
        // headless:false,
        actionTimeout:10000,
        screenshot:"only-on-failure", 
        testIdAttribute:"data-testid",
        //  testIdAttribute:"id",
        trace:"on",

    },
    projects:[
        {
            name:"chromium",
            use:{...devices["Desktop Chrome"]}
        }
    ]
})