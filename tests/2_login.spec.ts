import { test } from "@playwright/test";

import { LoginPage } from "../pages/Login.page";

// we can use any other name in place of jsonData
import jsonData from '../resources/userData.json';

test('User login', async ( {page} )=>{

    page.goto("https://dailyfinance.roadtocareer.net/login");

    const login = new LoginPage(page);

    // to take the latest/last registered user from the json file
    const latestUser = jsonData[jsonData.length-1];

    await login.doLogin(latestUser.email, latestUser.password)
})