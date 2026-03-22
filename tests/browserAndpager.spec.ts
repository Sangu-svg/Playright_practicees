import {test,expect} from '@playwright/test'

test('Browser fixture',async function({browser}){
    const brContext = await browser.newContext()
    const newPageinBrwser  =await brContext.newPage()
    await newPageinBrwser.goto('https://mail.google.com/')
     await newPageinBrwser.waitForTimeout(5000)
    const newPageinBrwser1  =await brContext.newPage()
    await newPageinBrwser1.goto('https://www.flipkart.com/')
    await newPageinBrwser1.waitForTimeout(5000)
})

test('Page fixture', async ({page})=>{

    await  page.goto('https://www.flipkart.com/')
     await page.waitForTimeout(1000)
    await page.goto('https://mail.google.com/')
     await page.waitForTimeout(1000)
   

})