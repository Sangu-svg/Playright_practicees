import {test,expect} from '@playwright/test'
import { exec } from 'node:child_process';

const url='https://automationteststore.com/index.php?rt=account/create'


function getCurrentDateTime(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth());
  const day = String(now.getDate());
  const minutes = String(now.getMinutes());
  const hours =String(now.getHours());
  const seconds = String(now.getSeconds());
   const miliSeconds =String(now.getMilliseconds());
  return `${year}${month}${day}${hours}${minutes}${seconds}${miliSeconds}`;
}

const firstName= 'Username'+getCurrentDateTime()
const lastName ='LastName'+getCurrentDateTime()
const email = getCurrentDateTime()+'@gmail.com'

test('verify user registration',async function({page}){
await page.goto(url)

const allsections= await page.locator('h4.heading4').allTextContents();
//console.log(allsections)

const values1=allsections.map(function(values){

   
        console.log(values)
   
}
)

//console.log(values1)


await page.locator(`#AccountFrm_firstname`).highlight()
await page.locator(`#AccountFrm_firstname`).fill(firstName)
await page.locator(`#AccountFrm_lastname`).focus()
await page.locator(`#AccountFrm_lastname`).fill(lastName)
await page.locator(`#AccountFrm_email`).fill(email)
await page.locator('#AccountFrm_address_1').fill('Address 123')
await page.locator('#AccountFrm_telephone').fill('6648466378')
await page.locator('#AccountFrm_company').hover()
await page.locator('#AccountFrm_company').highlight()
await page.locator('#AccountFrm_company').fill('QSG')

const selectCountry= await page.locator('#AccountFrm_country_id')
await selectCountry.hover()
await selectCountry.selectOption({label:"India"})
//await expect(selectCountry).toHaveValue("India")
await page.locator('#AccountFrm_city').fill('Bagalkot');
await page.locator('#AccountFrm_zone_id').selectOption({label:"Karnataka"})
await expect (page.locator('#AccountFrm_zone_id')).toHaveValue("1489")  
await page.locator('#AccountFrm_postcode').fill('587103');

const userLogin=await page.locator(`#AccountFrm_loginname`)
await page.waitForTimeout(2000)
await userLogin.scrollIntoViewIfNeeded()
await page.waitForTimeout(1000)
await userLogin.fill(firstName)
await expect(userLogin).toHaveValue(firstName)
await page.locator(`#AccountFrm_password`).fill('Account@123')
await page.locator('#AccountFrm_confirm').fill('Account@123')
await page.getByLabel('Yes').focus()
await page.getByLabel('Yes').check()
await page.getByLabel('I have read and agree to the').focus()
await page.getByLabel('I have read and agree to the',{exact:false}).check()
await expect(page.getByLabel('I have read and agree to the')).toBeChecked() 
await page.waitForTimeout(200)
await page.getByLabel('I have read and agree to the',{exact:false}).check()
await page.getByTitle('Continue').click()
await expect(page.getByText(`Congratulations! Your new account has been successfully created!`)).toBeVisible();
await expect(page.getByText(`Your Account Has Been Created!`)).toBeVisible();
const textValue=await page.getByText
(`Congratulations! Your new account has been successfully created!`).textContent()

expect(textValue).toBe(`Congratulations! Your new account has been successfully created!`)
console.log(`${textValue} validated using toBe() function`)

const textValue2= await page.getByText(`Your Account Has Been Created!`).textContent()
expect(textValue2).toContain('Account Has Been Created')
console.log(`${textValue2} is validated using toContains() text method`)
console.log(firstName)
console.log('Account@123')

//multi seelct dropdown share dropdown values in array and it will select the all the dropdown values
//page.locator('#country').selectOption([{label:'India'},{label:'Raussia'},{label:'US'}])
})