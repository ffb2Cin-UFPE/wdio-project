import { expect, browser, $ } from '@wdio/globals'
import { buttonValue } from 'webdriverio';

describe('Locator test', () => {
    it('should check some locators', async () => {
        await browser.url(`https://naveenautomationlabs.com/opencart/index.php?route=account/register`)
        await browser.pause(5000);

        // 1. unique locator($)
        const firstNameLocator = await $("//*[@id='input-firstname']");
        const lastNameLocator = await $("//*[@id='input-lastname']");
        
        await firstNameLocator.setValue("Fabio");
        await lastNameLocator.setValue("Franklin");
        await browser.pause(5000);

        // 2. class name [.class] name or [class=]
        const logoLocator = await $('.img-responsive');
        await logoLocator.isExisting();
        //console.log('Is displayed', logoLocator);

        // 3. Text Selector: Selects elements that contain specific text. - TEXT
        const headerLocator = await $("//h1[text()='Register Account']");
        await headerLocator.waitForDisplayed({ timeout: 5000 })
        await expect(headerLocator).toHaveText('Register Account');

        // Text Selector: Selects elements that contain specific text. - BUTTON
        //const continueButtonLocator = await $("//input[@type='submit']");
        const continueButtonLocator = await $("//input[@value='Continue']");
        await continueButtonLocator.waitForDisplayed({ timeout: 5000 })
        
        // getText isnt working with 'Continue' mapping
        //const continueButtonValue = await continueButtonLocator.getText();
       
        //Text Selector: Selects elements that contain specific text. - LINKz
        const forgotenPasswordLink = await $("//a[@href='https://naveenautomationlabs.com/opencart/index.php?route=account/forgotten']");
        await forgotenPasswordLink.waitForDisplayed({ timeout: 5000 })
        await expect(forgotenPasswordLink).toHaveLink('https://naveenautomationlabs.com/opencart/index.php?route=account/forgotten');
        await expect(forgotenPasswordLink).toHaveText('Forgotten Password');
        });




//4. CSS Selector: Selects elements based on their CSS propert'ies.
        //const elementLocator = await $('css=button#id');


        //5. XPath Selector: Selects elements based on the XPath query.
        // const element = page.locator('xpath=//button [text ( )="Submit"]');





    })
