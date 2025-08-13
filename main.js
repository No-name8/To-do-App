const { DatabaseSync } = require('node:sqlite')
const database = new DatabaseSync('TODO.db');
const { app, BrowserWindow } = require('electron')
const path = require('node:path')
class UserValues{
    #Done = [];
    #UserInput = [];
    #numOfBoxes = 0;

    getdone(int){
        return this.#Done[int];
    }
    set done(bool){
        this.#Done.push(bool)
    }
    GetUserInput(int){
        return this.#UserInput[int];
    }
    set userInput(Input){
        if (this.#UserInput !== Input || this.#UserInput !== ""){
        }
        console.log(Input, "@24");
        this.#UserInput.push(Input);
        console.log(this.#UserInput, "@ 26");
        }
    
    get numbBoxes(){
        return this.#numOfBoxes;
    }
    set numbBoxes(input){
        this.#numOfBoxes = input + this.#numOfBoxes;
    }
}

const UserValue = new UserValues();

const numberToAddToBoxes = 1;

let win;

const createWindow = () => {

    win = new BrowserWindow({
        width: 800,
        height: 600,
        webPreferences:{
            
            preload:path.join(__dirname, 'preload.js'),
            nodeIntegration: false,
            contextIsolation: true
        }
    })

    win.loadFile('index.html')

    win.webContents.on('did-finish-load', () => {
    retrieveContent();
});
}
function retrieveCount(){
    const countRows = database.prepare('SELECT COUNT(*) FROM data'); 

    countRowsGet = countRows.get();

    if (countRowsGet === 0 || countRowsGet === undefined){
        return false;
    }else if (countRowsGet === Error){
        return false;
    }
    else{
        UserValue.numbBoxes = countRowsGet['COUNT(*)'];
        return true;
    }
    return 
}
function retrieveString(index){
    const statement = database.prepare("SELECT content_string FROM data WHERE key = ?");

    if (index !== 0){
    const row = statement.get(index);

    return row.content_string;
    }
    else{ return }
}
function retrieveBool(index){
    const statement = database.prepare("SELECT boolValue FROM data WHERE key = ?");

    const bool = statement.get(index);

    if (bool.boolValue === 0){
        return false
    }else{
        return true
    }
}
function retrieveContent(){

    if (retrieveCount() === false){
        return;
    }else{
        let numbIterations = UserValue.numbBoxes;
        for (let i = 1; i <= numbIterations; i++){
            win.webContents.send("SavedData", {
                string: retrieveString(i),
                bool: retrieveBool(i),
                num: 1
            });
        };
    }
};

app.whenReady().then(async () => {
    createWindow();
    

    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0){
            createWindow();
        }
    })
})

const { ipcMain } = require('electron');
ipcMain.on('dynamicCount', (Event, arg) => {
    if ( arg === true ){
        UserValue.numbBoxes = numberToAddToBoxes;
        let numbofboxes = UserValue.numbBoxes;
        Event.reply('dynamicCountReturn', numbofboxes);
    }
}); 

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin' ){
        app.quit();
    }
})



ipcMain.on('contentSend', (Event, sentText) => {
    console.log("send:", sentText);
    UserValue.userInput = sentText;
});

ipcMain.on('boolContentSend', (event, boolValue) => {
    UserValue.done = boolValue;
});

function SaveData(){
    console.log("saveData");
    let numIterations = UserValue.numbBoxes;
    database.exec(`
        CREATE TABLE IF NOT EXISTS data(
        key INTEGER PRIMARY KEY AUTOINCREMENT, 
        content_string TEXT,
        boolValue int
        )
        `);
    const insert = database.prepare('INSERT INTO data ( content_string, boolvalue) VALUES ( ?, ?)');
    for (let i = 0; i < numIterations; i++){
        console.log(i, "@107");
        let contentString = UserValue.GetUserInput(i);
        if (typeof contentString !== "string" ){
            console.log(contentString, "@110");
            continue;
        }
        const existCheck = database.prepare('SELECT 1 FROM data WHERE content_string = ?');
        const test = existCheck.get(contentString);
        if (test === undefined ){
            continue;
        }
        let boolval = UserValue.done(i);
        if (boolval === true) // if boolVal is true then uses numerical representation of one for true
        {
            console.log("@117", contentString);
            insert.run( contentString, 1);
        }
        else{ // if boolVal is not true then uses the numerical representation of zero for false
            console.log(contentString, "@121");
            insert.run( contentString, 0);
        }
    }
}


async function retrieveData(index)
{
    const statement = database.prepare('SELECT content_string FROM data WHERE key = ?'); 
    
    const rows = statement.get(index);
    if (!rows){
        return false;
    }
    else{
    UserValue.userInput = rows.content_string;
    }

    

    UserValue.numbBoxes = countRows;
}

ipcMain.handle('contentFetch', async (event, index) => {

    let data = UserValue.GetUserInput(index);
    if (data === undefined){
        await retrieveData(index); 
        data = UserValue.GetUserInput(index);
        if (data === undefined || data === null )
        {
            return "fuck you i guess";
        }else
        {
            return data;
        }
    }else{
        if (data === undefined || data === null )
        {
            return "fuck you i guess";
        }else
        {
            return data;
        }
    }

});

function saveRecursive(){
    console.log("save");
    SaveData();
    setTimeout(saveRecursive, 60000);
}
saveRecursive();

