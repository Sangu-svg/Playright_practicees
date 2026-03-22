import {test,expect} from '@playwright/test'
import path from 'path'
import fs from 'fs';

import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)


test('verify file download',async function({page}){

   await page.goto('https://demo.automationtesting.in/FileDownload.html')
   const fileDownalodevent=  page.waitForEvent('download')
   await page.getByRole('link',{name:'Download'}).click();
   const download= await fileDownalodevent
   const filename=await download.suggestedFilename()
   const downloadPath=path.join(__dirname,'/downloads',filename)
   await  download.saveAs(downloadPath)
   await expect(downloadPath).toContain(filename)
   await expect(fs.existsSync(downloadPath)).toBeTruthy()
})