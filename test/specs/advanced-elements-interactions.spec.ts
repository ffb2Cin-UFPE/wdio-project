describe.skip('advanced element interactions - examples', () => {
    beforeEach(async function() {
        await browser.maximizeWindow();
    });

    it('inputs', async () => {
        await browser.url("/Contact-Us/contactus.html");
        const firstNameTextField = $("[name='first_name']");

        //You can also use unicode characters like Left arrow or Back spaces:
        //https://w3c.github.io/webdriver/webdriver-spec.html#keyboard-actions
        //Doesn’t Clear element before typing:
        //https://webdriver.io/docs/api/element/addValue
        await firstNameTextField.addValue("Add your text here ");
        await firstNameTextField.addValue("My added text");
        //await browser.pause(2000);

        //Send a sequence of key strokes to an element (clears element before typing)
        //Keyword: clears before typing:
        //https://webdriver.io/docs/api/element/setValue
        await firstNameTextField.setValue("Hello how are you?");
        //await browser.pause(2000);

        //Clear a <textarea> or text <input> element’s value:
        //https://webdriver.io/docs/api/element/clearValue
        await firstNameTextField.clearValue();
        //await browser.pause(2000);
    });

    it.only('dropdowns', async() => {
        await browser.url("/Dropdown-Checkboxes-RadioButtons/index.html");

        //selectByAttribute
        //https://webdriver.io/docs/api/element/selectByAttribute
        const programmingLanguage_DropdownList = await $('#dropdowm-menu-1');
        await programmingLanguage_DropdownList.selectByAttribute('value', 'python');
        await expect(programmingLanguage_DropdownList).toHaveValue('python');
        await browser.pause(2000);

        //selectByIndex
        //https://webdriver.io/docs/api/element/selectByIndex
        const tech_DropdownList = await $('#dropdowm-menu-2');
        await tech_DropdownList.selectByIndex(2);
        await expect(tech_DropdownList).toHaveValue('TestNG', {ignoreCase: true});
        await browser.pause(2000);

        //selectByVisibleText
        //https://webdriver.io/docs/api/element/selectByVisibleText
        const frontendLanguage_DropdownList = await $('#dropdowm-menu-3');
        await frontendLanguage_DropdownList.selectByVisibleText('CSS');
        await expect(frontendLanguage_DropdownList).toHaveValue('CSS', {ignoreCase: true});
        await browser.pause(2000);
    });
});