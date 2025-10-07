import { expect, browser, $ } from '@wdio/globals'
import { buttonValue } from 'webdriverio';

describe.skip('Locator test', () => {
    it('should check some locators', async () => {
        await browser.url(`https://naveenautomationlabs.com/opencart/index.php?route=account/register`)
        await browser.pause(5000);

        // 1. unique locator($)
        //const firstNameLocator = await $("id=input-firstname"); [WDIO is not compatible.]
        const firstNameLocator = await $("//*[@id='input-firstname']");
        const lastNameLocator = await $("//*[@id='input-lastname']");

        await firstNameLocator.setValue("Fabio");
        await lastNameLocator.setValue("Franklin");
        await browser.pause(5000);

        // 2. class name [.class] name or [class=] [WDIO is compatible.]
        const logoLocator = await $('.img-responsive');
        await logoLocator.isExisting();

        // 3. Text Selector: Selects elements that contain specific text - TEXT [WDIO is not compatible.]
        //const headerLocator = await $("text=Register Account"); [WDIO is not compatible.]
        const headerLocator = await $("//h1[text()='Register Account']");
        await headerLocator.waitForDisplayed({ timeout: 5000 })
        await expect(headerLocator).toHaveText('Register Account');

        // Text Selector: Selects elements that contain specific text - BUTTON
        //const continueButtonLocator = await $("text=Continue");[WDIO is not compatible.]
        const continueButtonLocator = await $("//input[@value='Continue']");
        await continueButtonLocator.waitForDisplayed({ timeout: 5000 })

        //Text Selector: Selects elements that contain specific text - LINK
        //const forgotenPasswordLink = await $("text=Forgotten Password");[WDIO is not compatible.]
        const forgotenPasswordLink = await $("//a[@href='https://naveenautomationlabs.com/opencart/index.php?route=account/forgotten']");
        await forgotenPasswordLink.waitForDisplayed({ timeout: 5000 })
        await expect(forgotenPasswordLink).toHaveLink('https://naveenautomationlabs.com/opencart/index.php?route=account/forgotten');
        await expect(forgotenPasswordLink).toHaveText('Forgotten Password');

        //4. CSS Selector: Selects elements based on their CSS properties - [WDIO is compatible.] (ccs= not necessary)
        const emailLocator = await $("#input-email"); //ID
        await emailLocator.isClickable();
        await emailLocator.setValue("test@mail.com");
        const telephoneLocator = await $("#input-telephone"); //NOME
        await telephoneLocator.isClickable;
        await telephoneLocator.setValue("+55 99 99999-9999");
        const privacyCheckBox = await $("input[type='checkbox']"); //TYPE
        await privacyCheckBox.isClickable();
        await privacyCheckBox.click();

        //5. XPath Selector: Selects elements based on the XPath query - [WDIO is compatible.] (xpath= not necessary)
        const passwordLocator = await $("//input[@id='input-password']");
        await passwordLocator.isClickable();
        await passwordLocator.setValue("@qwerqwerqwe");
        const searchLocator = await $("//input[@name='search' and @type='text']");
        await searchLocator.setValue('Macbook Air');
        const searchButtonLocator = await $("//button[@type='button' and @class='btn btn-default btn-lg']");
        await searchButtonLocator.isClickable();
        await searchButtonLocator.click();
        await browser.pause(5000);

    });

})
