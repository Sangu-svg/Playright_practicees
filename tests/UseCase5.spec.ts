
import {test,expect} from '@playwright/test';

test("Tc tittle",async function({browser}){
   const context= await browser.newContext()
   const newpage=await context.newPage()
   await newpage.goto('https://www.flipkart.com/')
   await newpage.waitForTimeout(10000)

             
})

test('Tc title2h',async ({page})=>{

})