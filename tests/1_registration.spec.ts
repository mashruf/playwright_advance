import {test, expect} from '@playwright/test';

import { RegisterPage } from '../pages/Register.page';
import { Gender, UserModel } from '../models/userModel';
import { generateRandomNumber, saveJSONData } from '../utils/utils';

import {faker} from '@faker-js/faker';



test('User registration', async ( {page} )=>{

    await page.goto("https://dailyfinance.roadtocareer.net/login");

    // creating object of the RegisterPage class
    const registrationPage = new RegisterPage(page);

    // creating user model
    // user model is needed to pass  registrationPage() method
    // will not use faker for email and phone number
    // email should be of gmail and phone number should be from Bangladesh
    const userModel: UserModel = {
        
        firstName: faker.person.firstName(),
        lastName: faker.person.lastName(),

        // random name+random number@gmail.com
        email: `${faker.person.firstName()}${generateRandomNumber(111,999)}@gmail.com`,

        password: faker.internet.password(),

        // import generateRandomNumber method from util.ts
        // keeping first 3 numbers always the same
        // rest of the 8 number will be generated randomly
        phoneNumber: `015${generateRandomNumber(10000000,99999999)}`,

        address: faker.location.city(),

        gender: Gender.Male
    }

    await registrationPage.registerUser(userModel);
    saveJSONData(userModel, "./resources/userData.json")

    
})

