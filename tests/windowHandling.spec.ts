import { test, expect } from '@playwright/test'

test('window handle', async ({ page, context }) => {


    /*   New window handling
   */
    await page.goto('https://grotechminds.com/window-handle-and-handles/')

    const [newWin] = await Promise.all([
        page.waitForEvent('popup'),
        page.getByText('Launch Broweser 1', { exact: true }).first().click()
    ])
    await newWin.waitForLoadState('domcontentloaded')
    await newWin.bringToFront()
    await newWin.waitForTimeout(2000)
    await expect(newWin.getByRole('link', { name: 'About', exact: true })).toBeVisible()
    await expect(newWin.getByRole('link', { name: 'Store', exact: true })).toBeVisible()
    await newWin.locator('#APjFqb').fill('Entering value in child window')
    await newWin.waitForTimeout(2000)
    await newWin.close()
    await page.bringToFront()
    await page.waitForTimeout(2000)
    await expect(page.getByText('Launch Broweser 4', { exact: true }).first()).toBeVisible()


    /*  new Tab handling
   */
    const [newTab] = await Promise.all([
        context.waitForEvent('page'),
        page.getByText('Launch Tab1', { exact: true }).first().click()
    ])

    await newTab.waitForLoadState('domcontentloaded')
    await newTab.bringToFront()
    await expect(newTab.getByRole('link', { name: 'About', exact: true })).toBeVisible()
    await expect(newTab.getByRole('link', { name: 'Store', exact: true })).toBeVisible()
    await newTab.locator('#APjFqb').fill('Entering value in new tab')
    await newTab.close()
    await page.bringToFront()
    await expect(page.getByText('Launch Tab1', { exact: true }).first()).toBeVisible()
})