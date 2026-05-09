const { Builder, Browser } = require('selenium-webdriver')

let driver;

const getDriver = async () =>{
    if(driver === null || driver === undefined){
        driver = await new Builder().forBrowser(Browser.CHROME).build() 
    }
    return driver;
} 

module.exports = getDriver;