import {Page} from "@playwright/test";

export class AdminLoginPage{

    constructor (private page: Page){}

    async fillEmailOrPhone(email: string){
        await this.page.getByRole("textbox", {name: "Email or Phone Number"})
        .fill(email);
    }

    async fillPassword(password: string){
        await this.page.getByRole("textbox", {name: "Password"})
        .fill(password);
    }

    async clickLoginBtn(){
        await this.page.getByRole("button", {name: "Login →"})
        .click();
    }

    async doLogin(email:string, password:string){
        await this.fillEmailOrPhone(email);
        await this.fillPassword(password);
        await this.clickLoginBtn()
    }


}