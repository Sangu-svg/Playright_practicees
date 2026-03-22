import { test, expect } from '@playwright/test'

const username = 'Username202611319254742'
const password = 'Account@123'
const myProduct = 'SKINSHEEN BRONZER STICK'.toUpperCase()

test('End to End Test automation on shoping cart', async ({ page }) => {

    await page.goto('https://automationteststore.com/index.php?rt=account/login')
    await page.getByRole('heading', { name: 'Returning Customer', exact: true }).waitFor()
    await page.locator('#loginFrm_loginname').fill(`${username}`)
    await page.locator('#loginFrm_password').fill(`${password}`)
    await page.getByTitle('Login', { exact: true }).click()

    await expect(page.getByAltText('Automation Test Store')).toBeVisible()
    await page.getByTitle('Home', { exact: true }).click()
    await page.waitForTimeout(3000)
    const Allproducts = await page.locator('a.prdocutname')
    await Allproducts.last().waitFor()



    const productsCount = await Allproducts.count()



  await  Allproducts.filter({hasText:`${myProduct}`}).first()
  .locator('xpath=ancestor::div[contains(@class,"col-md-3")]')
  .locator(`a[title='Add to Cart']`).click();
  await   expect (Allproducts.filter({hasText:`${myProduct}`}).first()
  .locator(`xpath=ancestor::div[contains(@class,'col-md-3')]`).locator(`a[title='Added to cart']`)).toBeVisible()
    
await 
   /*  for (let i = 0; i < productsCount - 1; i++) {
        const produtsNames = await Allproducts.nth(i).innerText()
        console.log(produtsNames)
        if (myProduct === produtsNames) {
           await Allproducts.nth(i).locator('xpath=ancestor::div[contains(@class,"col-md-3")]').locator(`a[title='Add to Cart']`).click();
            await expect(Allproducts.nth(i).locator(`xpath=ancestor::div[contains(@class,'col-md-3')]`).locator(`a[title='Added to cart']`)).toBeVisible()
            break;
        }
    } */


    await page.locator(`(//span[text()='Cart'])[1]`).click()
    await expect(page.locator(`//tbody/tr/td/a[text()='Skinsheen Bronzer Stick']/parent::td/following::td[@class='total'][1]`)).toHaveText('$29.50')


    await page.getByRole('row', { name: 'Skinsheen Bronzer Stick' })
        .getByRole('cell').nth(3).hover()
    await page.getByRole('row', { name: 'Skinsheen Bronzer Stick' })
        .getByRole('cell').nth(3).highlight()

    await page.waitForTimeout(5000)


    const productnewPrice = await page.getByRole('row', { name: 'Skinsheen Bronzer Stick' })
        .getByRole('cell').nth(3).textContent()

    console.log(`product new Price ${productnewPrice}`)

    const allcartProducts = await page.locator('tbody td.name a')

    await page.getByRole('row', { name: 'Sub-Total:' }).getByRole('cell').last().scrollIntoViewIfNeeded()
    //Get prices and compahre with total
    const subTotalPrice = await page.getByRole('row', { name: 'Sub-Total:' }).getByRole('cell').last().textContent()
    const flatShippingRate = await page.getByRole('row', { name: 'Flat Shipping Rate:' }).getByRole('cell').last().textContent()

    console.log(subTotalPrice)
    console.log(flatShippingRate)

    const subTotal = Number(subTotalPrice?.replace(/[^0-9.]/g, ''))
    const flatShippingPrice = Number(flatShippingRate?.replace(/[^0-9.]/g, ''))

    const orderTotal = '$' + (subTotal + flatShippingPrice).toFixed(2).toString()
    console.log(orderTotal)

    const total = await page.getByRole('row', { name: 'Total:' }).getByRole('cell')
        .last().innerText()

    expect(total).toBe(orderTotal)
    //Place Order
    await page.locator('#estimate_country').selectOption({ 'label': 'Fiji' })

    await page.locator('#estimate_country_zones').selectOption({ 'label': 'Eastern Division' })
    await expect(page.locator('#estimate_country')).toHaveValue('71')
    await page.locator('#estimate_postcode').fill('35497')

    await page.locator('#cart_checkout1').first().click()
    await expect(page.getByRole('heading', { name: 'Checkout Confirmation' })).toHaveText('Checkout Confirmation')
    const priceInConfirmationPage = await page.getByRole('row', { name: 'Total:' }).getByRole('cell').last().textContent()

    console.log(`priceInConfirmationPage ${priceInConfirmationPage}`)
    expect(total).toBe(priceInConfirmationPage)
    await page.locator('#checkout_btn').click()
    const orderId = await page.locator('.mb40 p').nth(1).textContent();
    console.log(`pure orderId ${orderId}`)
    const orderIds = orderId?.replace(/[^0-9.]/g, '')

    console.log(`pure orderId ${orderIds}`)

    await expect(page.locator('.mb40 p').nth(4)).toHaveText('Thank you for shopping with us!')
})


