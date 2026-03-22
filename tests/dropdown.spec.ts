import {test,expect} from '@playwright/test'

test('dropdown values seeltion',async function({page})
{
    await page.goto('https://demoqa.com/')
    //await page.locator(`//h5[text()='Forms']`).scrollIntoViewIfNeeded()
    await page.locator(`//h5[text()='Forms']`).click()
    await page.locator(`//span[text()='Practice Form']`).click()
     await expect(page.getByRole('heading',{name:'Practice Form',exact:true})).
    toHaveText('Practice Form')

   // await page.locator('#stateCity-label').scrollIntoViewIfNeeded()
    await page.locator('#state').click()
   // await page.locator(`//div[text()='Haryana']`).first().click()
   await page.locator('#react-select-3-option-3').first().click()

    
    const selectedState=await page.locator(`div.css-1dimb5e-singleValue`).innerText()
    expect(selectedState).toBe('Rajasthan')

    await page.waitForTimeout(2000)
    await page.locator('#city').click()
    //await page.locator(`//div[text()='Karnal']`).nth(0).click()
    await page.locator('#react-select-4-option-1').first().click()
    await page.waitForTimeout(2000)

 const selectedCity=  await page.locator(`div.css-1dimb5e-singleValue`).innerText();
 expect(selectedCity).toBe('Jaiselmer')


//  const fromElement= page.locator('#tag')
//   const targetElement= page.locator('#tag1')

//   fromElement.dragTo(targetElement)

//   fromElement.hover()
//   page.mouse.down()
//   targetElement.hover()
//   page.mouse.up()





})  

