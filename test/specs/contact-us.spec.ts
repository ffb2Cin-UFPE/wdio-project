describe.skip('Webdriver university Tests - contact us page', () => {
    beforeEach(async () => {
        await browser.url('/Contact-Us/contactus.html');
        await browser.maximizeWindow();
        console.log(`>>Browser Object: ${JSON.stringify(browser)}`);
    });
    //Positive scenario 
    /**
    * [await] word needs to be implemented with [async] before the function declaration to transform the function returns in a Promise 
    */
    it('Valid submission  - submit all information', async () => {
        //Browser actions constantsBrowser actions constan
        const firstName = await $('//*[@name="first_name"]');
        const lastName = await $('//*[@name="last_name"]');
        const emailAddress = await $('//*[@name="email"]');
        const messageComment = await $('//*[@name="message"]')
        const submitButton = await $('//input[@value="SUBMIT"]')

        //Setting browser actions
        await firstName.setValue("Joe");
        await lastName.setValue("Inside");
        await emailAddress.setValue("joeinside@google.com");
        await messageComment.setValue('webdriverio test using webdriver university');
        await submitButton.click();
        await browser.pause(5000);
        const successfulSubmissionHeader = $('#contact_reply > h1');
        await expect(successfulSubmissionHeader).toHaveText('Thank You for your Message!');
        //Jest Assertion:
        //const successfulSubmissionHeader2 = await $('#contact_reply > h1').getText();
        //expect(successfulSubmissionHeader2).toEqual('Thank You for your Message!555');

    });

    //Negative scenario
    it('Invalid submission - don`t submit all information ', async () => {
        //Browser actions constantsBrowser actions constan
        const firstName = await $('//*[@name="first_name"]');
        const lastName = await $('//*[@name="last_name"]');
        const messageComment = await $('//*[@name="message"]')
        const submitButton = await $('//input[@value="SUBMIT"]')

        //Setting browser actions
        await firstName.setValue("Mary");
        await lastName.setValue("Inside");
        await messageComment.setValue('webdriverio test using webdriver university');
        await submitButton.click();
        await browser.pause(5000);
        const unsuccessfulSubmissionMessage = $('body');
        await expect(unsuccessfulSubmissionMessage).toHaveText('Error: all fields are required\nError: Invalid email address');

    });
});
