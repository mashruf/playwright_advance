import {test, expect} from '@playwright/test';

import { AdminLoginPage } from '../pages/AdminLogin.page';

test('user can login',async ( {page} )=>{

    page.goto("https://dmoneyportal.roadtocareer.net/login");

    const loginPage = new AdminLoginPage(page);

    await loginPage.doLogin("admin@dmoney.com", "1234");

    await page.pause();

})