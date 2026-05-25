import { test, expect } from '@playwright/test';

test.describe("Login Functionality",()=>{
  // Hooks
  test.beforeEach("Go to the login page",async ({page})=>{
      // Navigation
  await page.goto('https://katalon-demo-cura.herokuapp.com/');
  await page.locator('#menu-toggle').click();

  // Login
  await page.getByRole('link', { name: 'Login' }).click();


  })
  test('Should allow login', async ({ page }) => {
  // // Navigation
  // await page.goto('https://katalon-demo-cura.herokuapp.com/');
  // await page.locator('#menu-toggle').click();

  // // Login
  // await page.getByRole('link', { name: 'Login' }).click();
  await page.getByLabel('Username').fill('John Doe');
  await page.getByLabel('Password').fill('ThisIsNotAPassword');
  await page.getByRole('button', { name: 'Login' }).click();

  // Assertion
  await expect(page.getByRole('heading', { name: 'Make Appointment' })).toBeVisible();
});


test('Should not allow login', async ({ page }) => {
// // Navigation
// await page.goto('https://katalon-demo-cura.herokuapp.com/');
// await page.locator('#menu-toggle').click();

// // Login
// await page.getByRole('link', { name: 'Login' }).click();
await page.getByLabel('Username').fill('John De');
await page.getByLabel('Password').fill('ThisIsNotAPassword');
await page.getByRole('button', { name: 'Login' }).click();

// Assertion
await expect(page.locator('#login')).toContainText('Login failed! Please ensure the username and password are valid.');  
})

})
