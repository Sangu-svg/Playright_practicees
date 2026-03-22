import {test,expect} from '@playwright/test'


/* test('Verify Iframe',async function({page}){
    await page.goto('https://practice-automation.com/iframes/')
    await page.waitForTimeout(4000)
    await expect(page.getByRole('heading',{name:'Iframes'})).toHaveText('Iframes')
     await page.waitForTimeout(3000)
    const framePage= page.frameLocator('#iframe-2')
     await page.waitForTimeout(4000)
    await  expect(framePage.getByRole('heading',{name:`Selenium automates browsers. That's it!`})).toContainText(`Selenium automates browsers.`)
    console.log('switched to frame')
    await framePage.getByRole('link',{name:'Register now!'}).click()
    
}) */
    

/* test('upload files',async({page})=>{


const filepath1="C:/Users/AshwiniSangamesh/Downloads/Bench CV ppt.pptx"
const filepath2="C:/Users/AshwiniSangamesh/Downloads/Train ticket 1st jan.png"


await page.goto('https://formstone.dev/components/upload/demo/')
await page.waitForTimeout(4000)
await page.locator('input.fs-upload-input').nth(3).scrollIntoViewIfNeeded()
await page.waitForTimeout(4000)
await page.locator('input.fs-upload-input').nth(3).setInputFiles([filepath1,filepath2])
await page.waitForTimeout(4000)
await page.locator('input.fs-upload-input').nth(3).setInputFiles([])
await page.waitForTimeout(5000)
}) */

test('shadow dom elements',async({page})=>{

    await page.goto('https://www.htmlelements.com/demos/menu/shadow-dom/')
    await expect(page.getByRole('heading',{name:'Smart.Menu'})).toBeVisible()
    const framePage=await page.frameLocator('iframe.demo-frame')
    await page.waitForTimeout(3000)
    await framePage.locator('div.smart-menu-item-label-container').first().click()
     await page.waitForTimeout(3000)
    let allValues=  await framePage.locator('div.smart-menu-item-label-element span').allTextContents()
     await page.waitForTimeout(3000)
    console.log(allValues)
})
