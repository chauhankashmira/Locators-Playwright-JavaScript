//const {test, expect} = require('@playwright/test')
import {test,expect} from '@playwright/test'

test('Locators', async ({page})=>{

    await page.goto("https://www.demoblaze.com/index.html")

    //click on login button   - property
    //await page.locator('id=login2').click()
    await page.click('id=login2')

    //provide username  - CSS
    //await page.locator('#loginusername').fill("chauhankashmira@yahoo.co.uk")
    await page.fill('#loginusername','chauhankashmira@yahoo.co.uk')
    //await page.type('#loginusername','chauhankashmira@yahoo.co.uk)

    //provide password  - CSS
    await page.fill("input[id='loginpassword']",'Smartbaby1')

    //Click on login button  - XPath
    await page.click("//button[normalize-space()='Log in']")

    //verify logout link presence  - XPath
   const logoutlink= await page.locator("//a[normalize-space()='Log out']")

    await expect(logoutlink).toBeVisible();

    await page.close()

})
