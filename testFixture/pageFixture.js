import {test,expect} from '../testFixture/browserFixture';
const base = require('../testFixture/browserFixture');

const {HomePage} = require('../pages/homePage');

exports.test = base.test.extend({
    homePage: async({browserPage},use)=>{
        console.log("In Home Page..!!");
        await use(new HomePage(browserPage.page));
    }
});
exports.expect = base.expect;