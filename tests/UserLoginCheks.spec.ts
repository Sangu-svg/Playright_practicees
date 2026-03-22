import {test,expect} from '@playwright/test'

test('home page validation',async function({page,context}){

//Username202611319254742
//Account@123
    
    await page.goto('https://automationteststore.com/index.php?rt=account/login')
    await page.locator('#loginFrm_loginname').fill('Username202611319254742')
    await page.locator('#loginFrm_password').fill('Account@123')
    await page.getByTitle('Login').click()
    await expect (page.getByAltText('Automation Test Store',{exact:true})).toBeVisible()
    const header=await page.getByTitle('Automation Test Store').getAttribute('alt')
        console.log(`using getAttrbute ${header}`)
     expect (header).toBe('Automation Test Store')

   await expect(page.getByRole('link',{name:'Welcome back Username202611319254742',exact:true}))
     .toHaveText('Welcome back Username202611319254742')


    const welComeUserHeader= await page.getByRole('link',
        {name:'Welcome back Username202611319254742',exact:true})
        .innerText()

       const normalized = welComeUserHeader.replace(/\s+/g, ' ').trim();

    console.log(`using textContent ${normalized}`)
    expect (normalized).toBe('Welcome back Username202611319254742')
        expect (normalized).toMatch('Welcome back Username202611319254742')
    expect (normalized).toContain('Username202611319254742')

    await expect(page.locator('span.subtext')).toHaveText('Username202611319254742')

    const userNameTextcontent=await page.locator('span.subtext').textContent()

    const usernameUsingInnerText=await page.locator('span.subtext').innerText()

    console.log(`using textContent on user ${userNameTextcontent}`)
    console.log(`using innertext on user ${usernameUsingInnerText}`)

    expect(usernameUsingInnerText).toBe('Username202611319254742')
    expect(userNameTextcontent).toBe('Username202611319254742')

    const allTiles= await page.locator('div.dash-tile-header').allInnerTexts()
    console.log(allTiles)

    const OrgValues=[
  'Manage Address Book',
  'Order history',
  'Downloads',
  'Transaction history'
]

    allTiles.map((values,index,OrgArray)=>{

         expect(OrgValues).toContain(values)
        console.log(`values one by one ${values}`)
        if(values==='Manage Address Book')
        {
            console.log(`values present ${values}`)  
            
        }
    })

          await page.waitForTimeout(2000)
      await page.getByRole('link',{name:'Apparel & accessories',exact:true}).hover()
      await page.waitForTimeout(2000)


      page.on('dialog',(event)=>{
        event.accept()
        event.message()
      })
/* 
 //window handling  Use Promise.all() with page.waitForEvent('popup')
               const [allPops] = await Promise.all([
                 page.waitForEvent('popup'),
                 page.locator('#popup').click()
                ])

                allPops.waitForLoadState('domcontentloaded')
                allPops.locator('enter').fill('window')
                allPops.close()
 */
               
    page.on('dialog',function(even){
          even.accept()
          even.message()
    }) 

    

})

