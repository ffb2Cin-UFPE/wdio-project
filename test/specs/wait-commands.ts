describe('wait commands - examples', () => {
    beforeEach(async () => {
        await browser.maximizeWindow();
        await browser.url("/Ajax-Loader/index.html");    
    });

    it('pause command', async () => {
        const clickMe_Button = await $("//*[text()='CLICK ME!']/..");

        await browser.pause(5000);
        await clickMe_Button.click();
        await browser.pause(1500);
    });
	
    it('waitForClickable', async() => {
        const clickMe_Button = await $('#button1');
        //await clickMe_Button.waitForClickable({timeout: 3000});
        await clickMe_Button.waitForClickable();
        await clickMe_Button.click();
        await browser.pause(1500);
    });
	
    it('waitForDisplayed', async() => {
        const clickMe_Button = await $('#button1');
        await clickMe_Button.waitForDisplayed();
    });
	
    it.only('waitForExist', async() => {
        const clickMe_Button = await $('#button1');
        await clickMe_Button.waitForExist();
    });
});