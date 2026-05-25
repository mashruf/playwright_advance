import fs from 'fs';

export function generateRandomNumber(min:number, max:number){
    return Math.floor(Math.random() * (max-min)+min)
}

export function saveJSONData(jsonObject: object, filePath: string){

    let jsonArray = fs.readFileSync(filePath);

    let userDataArray = JSON.parse(jsonArray);

    userDataArray.push(jsonObject)

    fs.writeFileSync(filePath, JSON.stringify(userDataArray, null, 2));
}
