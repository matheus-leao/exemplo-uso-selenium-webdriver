const { By, Key, until } = require('selenium-webdriver')
const getDriver = require('../test/helper/driverHelper.js')
const assert = require('assert')

describe('Testes modulo de login', ()=>{
    let driver;

    before(async ()=>{
        driver = await getDriver()
        await driver.get('https://quick-notes.club/')
    })

    after(async ()=>{
        await driver.quit()
    })

    it('Test', async()=>{
        await driver.findElement(By.id('login-email')).sendKeys('test@dor.com')
        await driver.findElement(By.id('login-password')).sendKeys('12345678', Key.ENTER)

        await driver.wait(until.elementIsVisible(driver.findElement(By.id('user-name'))), 1000)
        const saudacao = await driver.findElement(By.id('user-name')).getText();
        assert.equal(saudacao, 'Hi, Testador');
       
    })
})