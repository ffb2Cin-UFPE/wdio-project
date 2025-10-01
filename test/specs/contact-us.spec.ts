describe('Webdriver university Tests - contact us page', () => {
    beforeEach(async () => {
        await browser.maximizeWindow();
        await browser.pause(5000);
    });
    //Positive scenario 
    /**
    * [await] word needs to be implemented with [async] before the function declaration to transform the function returns in a Promise 
    */
    it('Valid submission  - submit all information', async () => {
        await browser.url('/Contact-Us/contactus.html');
        //First name
        const firstName = await $('//*[@name="first_name"]');
        //Last name
        const lastName = await $('//*[@name="last_name"]');
        //Email address 
        const emailAddress = await $('//*[@name="email"]');
        //Coments
        const messageComment = await $('//*[@name="message"]')
        //Submit action 
        const submitButton = await $('//*[@value="SUBMIT"]')


        // To set a constant value
        await firstName.setValue("Joe");
        await lastName.setValue("Inside");
        await emailAddress.setValue("joeinside@google.com");
        await messageComment.setValue('webdriverio test using webdriver university');
        await submitButton.click();
        await browser.pause(5000);

    });
    //Negative scenario
    it('Invalid submission - don`t submit all information ', () => {
        //First name
        //Last name
        //Coments
        //Submit action     
    });
});