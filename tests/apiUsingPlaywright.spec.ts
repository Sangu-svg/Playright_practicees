import { test, expect, request } from '@playwright/test';

  let requests:any
  let id:any

  test.beforeEach('new context started',async ()=>{
   requests = await request.newContext()
})


const url = 'https://api.restful-api.dev/objects';

const getURL='https://api.restful-api.dev/objects/id'

const payload = {
    name: "Apple MacBook Pro 18",
    data: [{
        year: 2019,
        price: 1849.99,
        CPUmodel: "Intel Core i9",
        hardDisk: "1 TB"
         },

        {
        year: 2025,
        price: 27636.99,
        CPUmodel: "Octo Core i18",
        hardDisk: "2 TB"
    }]
}


const putPayload={
  "name": "Samsung  Pro 16",
  "data": {
    "year": 2026,
    "price": 12000.99,
    "CPU model": " updated Intel Core i9",
    "Hard disk size": "10 TB",
    "color": "sky blue"
  }
}

test('login API', async () => {

    const response = await requests.post(url, { data: payload })
    await expect(await response.status()).toBe(200)
    const jsonForm = await response.json()
    id= await jsonForm.id
    const yearss= await jsonForm.data.map(async (addressValues:any)=>{
    return await addressValues.CPUmodel
    })
    console.log(yearss)
})

test('get api',async()=>{

    const getURLnew=getURL.replace('id',`${id}`)
     const getBody=await requests.get(getURLnew)

     console.log(getURLnew)
     console.log(await getBody.json())
     const jsonFORM= await getBody.json()

     console.log(await jsonFORM.id)
     console.log(`${id}`)

    await expect(await jsonFORM.id).toBe(`${id}`)
})


test('put request',async ()=>{

      const putURLnew=getURL.replace('id',`${id}`)
      const response:any = await requests.put(putURLnew,{data:putPayload})

      await expect(await response.status()).toBe(200)        

      const jsonResp:any=await response.json()

      console.log(jsonResp)

      await expect(await jsonResp.name).toBe('Samsung  Pro 16')

     
})

