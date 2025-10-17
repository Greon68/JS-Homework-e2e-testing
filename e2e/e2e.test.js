import puppeteer from "puppeteer";
import { fork } from "child_process";

jest.setTimeout(30000); // default puppeteer timeout

describe("test check", () => {
    let browser = null;
    let page = null;
    let server = null;
    const baseUrl = "http://localhost:8091";

    beforeAll(async () => {
        server = fork(`${__dirname}/e2e.server.js`);
        await new Promise((resolve, reject) => {
            if (server.connected) {
                process.send('ok');
                resolve()
            } else {
                reject();
            }
        });

        const options = {
            args: ['--no-sandbox', '--disable-setuid-sandbox'], // настройка для сред ci/cd
            slowMo: 100,
            // расскомментировать для локального прогона и закомменитровать для ci/cd
            // headless: false, 
            // devtools: false,
        }

        browser = await puppeteer.launch(options);
        page = await browser.newPage();

        

    });

    afterAll(async () => {
        await browser.close();
        server.kill();
    });

    test('валидация правильного введения номера карты',async()=>{
        await page.goto( baseUrl);
        const inp = await page.$('.input');
        const btn = await page.$('.btn');
        const number = '6759-9659-7041-2924' ;

        await inp.type(number);
        await btn.click();
        expect( await page.waitForSelector('.valid')).toBeTruthy()
    });

    test('вводим малое колличество цифр в номере карты', async ()=>{
        await page.goto( baseUrl);
        const inp = await page.$('.input');
        const btn = await page.$('.btn');
        const number = '3708' ;
        const text ='Введено неверное количество цифр номера карты' 

        await inp.type(number);
        await btn.click();

        expect(await page.$eval('.result', (elem)=> elem.textContent)).toBe(text)
    });

    test('подсвечиваем картинку платёжной системы Viza Electron при корректном вводе номера карты(без клика кнопки)', async()=>{
        await page.goto( baseUrl);
        const inp = await page.$('.input');        
        const number = "4175000609405585" ;
        await inp.type(number);
       
        expect( await page.waitForSelector('.active')).toBeTruthy()
    })

;
});


