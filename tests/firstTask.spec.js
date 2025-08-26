import {test,expect} from '../testFixture/pageFixture';

/**
 Test Scenario 1:

1. Open LambdaTest’s Selenium Playground from
https://www.lambdatest.com/selenium-playground
2. Click “Simple Form Demo”.
3. Validate that the URL contains “simple-form-demo”.
4. Create a variable for a string value e.g.: “Welcome to LambdaTest”.
5. Use this variable to enter values in the “Enter Message” text box.
6. Click “Get Checked Value”.
7. Validate whether the same text message is displayed in the right-hand
panel under the “Your Message:” section.
 */

test("Task Scenario One -  Validate Simple Form Demo message ", async({homePage})=>{
    await homePage.openBrowser();
    await homePage.taskScenarioOne();
    console.log("Task scenario One completed..!!");
})

test("Task Scenario Two - Validate Drag & Drop Slider value", async({homePage})=>{
    await homePage.openBrowser();
    await homePage.verifyDragAndDropSlider();
    console.log("Task Scenario Two Completed..!!");
})


test("Task Scenario Three - Validate Input Form Submit", async({homePage})=>{
    await homePage.openBrowser();
    await homePage.fillTheForm();
    console.log("Task Scenario Three Completed..!!");
})