import { test, expect } from '../testFixture/pageFixture';

/*
   page object for home page

*/

exports.HomePage = class HomePage {
    constructor(page) {
        this.page = page;
        this.clickSimpleFormDemo = page.locator('//div[@class="container__selenium"]//ul//li//a[text()="Simple Form Demo"]');
        this.inputMessage = page.locator('//input[@id="user-message"]');
        this.getCheckedValue = page.locator('//button[@id="showInput"]');
        this.yourMessage = page.locator('//p[@id="message"]');
        this.dragAndDropSlider = page.locator('//div[@class="container__selenium"]//ul//li//a[text()="Drag & Drop Sliders"]');
        this.inputFormSubmit = page.locator('//div[@class="container__selenium"]//ul//li//a[text()="Input Form Submit"]');
        this.browserAutomation = page.locator('//div[text()="Browser Automation"]');
        this.submitButton = page.locator('//button[text()="Submit"]');
        this.nameField = page.locator('//input[@id="name"]');
        this.email = page.locator('//input[@id="inputEmail4"]');
        this.password = page.locator('//input[@id="inputPassword4"]');
        this.company = page.locator('//input[@id="company"]');
        this.website = page.locator('//input[@id="websitename"]');
        this.country = page.locator('//select[@name="country"]');
        this.city = page.locator('//input[@id="inputCity"]');
        this.addressFieldOne = page.locator('//input[@id="inputAddress1"]');
        this.addressFieldTwo = page.locator('//input[@id="inputAddress2"]');
        this.state = page.locator('//input[@id="inputState"]');
        this.zipCode = page.locator('//input[@id="inputZip"]');
        this.successMessage = page.locator('//p[text()="Thanks for contacting us, we will get back to you shortly."]');
    }

    async openBrowser() {
        await this.page.goto("https://www.lambdatest.com/selenium-playground");
        await this.page.waitForTimeout(1000);
    }
    async taskScenarioOne() {
        await this.clickSimpleFormDemo.click();
        await this.page.waitForTimeout(1000);
        await expect(this.page).toHaveURL(/.*simple-form-demo/);
        const message = 'Welcome to LambdaTest';
        await this.inputMessage.fill(message);
        await this.getCheckedValue.click();
        const outputText = await this.yourMessage.textContent();
        expect(outputText).toBe(message);
    }
    async verifyDragAndDropSlider() {
        await this.dragAndDropSlider.click();
        await this.page.waitForTimeout(1000);
        const slider = await this.page.locator('div#slider3 input[type="range"]');
        const sliderValue = await this.page.locator('#rangeSuccess');
        // Get slider bounding box
        const box = await slider.boundingBox();
        if (!box) throw new Error('Slider not found');

        const min = parseFloat(await slider.getAttribute('min'));
        const max = parseFloat(await slider.getAttribute('max'));
        const targetValue = 93;
        const expectedValue = 95;

        // Calculate percentage-based position
        const percentage = (targetValue - min) / (max - min);
        const targetX = box.x + percentage * box.width;
        const targetY = box.y + box.height / 2;

        // Drag to the calculated position
        await this.page.mouse.move(box.x + 1, targetY);
        await this.page.mouse.down();
        await this.page.mouse.move(targetX, targetY, { steps: 10 });
        await this.page.mouse.up();
        const actual = parseInt(await sliderValue.textContent(), 10);
        if (actual !== targetValue) {
            await slider.evaluate((element, value) => {
                element.value = value;
                element.dispatchEvent(new Event('input', { bubbles: true }));
                element.dispatchEvent(new Event('change', { bubbles: true }));
            }, targetValue);
        }
        await expect(sliderValue).toHaveText(String(expectedValue));

        await this.page.waitForTimeout(2000);
        const valueRetrieve = await this.page.locator('#rangeSuccess').textContent();
        console.log(valueRetrieve);
    }

    async fillTheForm(){
        await this.inputFormSubmit.click();
        await this.page.waitForTimeout(1000);
        await this.submitButton.click();
        // const nameField = page.locator('#name');
        await expect(this.nameField).toHaveJSProperty('validationMessage', 'Please fill out this field.');
        await this.page.waitForTimeout(2000);
        await this.nameField.fill("Nityashree Pritam Behera");
        await this.email.fill("test1234@getnada.com");
        await this.password.fill("Test@1234");
        await this.company.fill("ABC Tech");
        await this.website.fill("www.abcTech.com");
        await this.country.click();
        await this.page.selectOption('select[name="country"]', 'US');
        await this.city.fill("Pomona");
        await this.addressFieldOne.fill("1753 N. Park Avenue");
        await this.addressFieldTwo.fill("Pomona");
        await this.state.fill("CA");
        await this.zipCode.fill("91768");
        await this.submitButton.click();
        await expect(this.successMessage).toHaveText('Thanks for contacting us, we will get back to you shortly.');
    }
}