const {test,expect} = require('@playwright/test');

test('Browser Context-Validating Error login', async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();

    const userName = page.locator('#username');
    const signIn = page.locator("#signInBtn");
    const cardTitles = page.locator(".card-body a");

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());

    // css
    await userName.type("rahulshetty");
    await page.locator("[type='password']").type("Learning@830$3mK2");
    await signIn.click();

    console.log(await page.locator("[style*='block']").textContent());

    await expect(page.locator("[style*='block']")).toContainText('Incorrect');

    // type - fill
    await userName.fill("");
    await userName.fill("rahulshettyacademy");

    await signIn.click();

    console.log(await cardTitles.first().textContent());

    console.log(await cardTitles.nth(0).textContent());

    console.log(await cardTitles.allTextContents());

});

test('Web Client App login', async ({ page }) => {
   
   const email = "anshika@gmail.com";
   
   await page.goto("https://rahulshettyacademy.com/client");

   await page.locator("#userEmail").fill(email);
   await page.locator("#userPassword").type("Iamking@000");
   await page.locator("[value='Login']").click();
   await page.waitForLoadState('networkidle');
   await page.locator(".card-body b").first().waitFor();
   
   const titles = await page.locator(".card-body b").allTextContents();
   console.log(titles); 
 
});

test('UI Controls', async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

    
    const dropdown = page.locator("select.form-control");
    await dropdown.selectOption("consult"); // Input in select tag

    // Handle radio buttons
    const radioButtons = page.locator(".radiotextsty");
    await radioButtons.last().click();
    await expect(radioButtons.last()).toBeChecked();
    await expect(radioButtons.first()).not.toBeChecked();

    //Assertion to check attribute value
    const documentLink = page.locator("[href*='documents-request']");
    await expect(documentLink).toHaveAttribute("class", "blinkingText");

    page.pause();
});

test('@Child windows hadl', async ({browser})=>
 {
    const context = await browser.newContext();
    const page =  await context.newPage();
    
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const documentLink = page.locator("[href*='documents-request']");
 
    const [newPage]=await Promise.all(
    [
      context.waitForEvent('page'),//listen for any new page pending,rejected,fulfilled
      documentLink.click(),
    ])//new page is opened
   
 
    const  text = await newPage.locator(".red").textContent();
    const arrayText = text.split("@")
    const domain =  arrayText[1].split(" ")[0]
    //console.log(domain);
    await page.locator("#username").fill(domain);
    console.log(await page.locator("#username").inputValue());

});
