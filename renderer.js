let userText = []
let currentBoxCount = 0;

async function createBoxes( currentBoxCount, Text ){
    const container = document.getElementById('dynamicBoxes');

    userText.push(Text);

    container.innerHTML = '';

    for (let i = 0; i < currentBoxCount; i++ ){
        const boxContainer = document.createElement('div');
        boxContainer.classList.add('dynamicBoxContainer');
        boxContainer.id = i
        container.appendChild(boxContainer);

        const tickbox = document.createElement('button');
        tickbox.classList.add('tickBox');
        boxContainer.appendChild(tickbox);



        const box = document.createElement('div');
        box.classList.add('dynamictextBox');
        

        const currentText = userText[i] || "[no_content]";
        box.innerText = currentText;

        boxContainer.appendChild(box);
    }
}
function createboxesButDifferent(currentBoxCount, Text){
    const container = document.getElementById('dynamicBoxes');

    userText.push(Text);

    container.innerHTML = '';

    for (let i = 0; i < currentBoxCount; i++ ){
        const boxContainer = document.createElement('div');
        boxContainer.classList.add('dynamicBoxContainer');

        container.appendChild(boxContainer);

        const tickBoxAlternate = document.createElement('button');
        tickBoxAlternate.classList.add('tickBoxAlternate');
        boxContainer.appendChild(tickBoxAlternate);



        const box = document.createElement('div');
        box.classList.add('dynamictextBox');
        

        const currentText = userText[i] || "[no_content]";
        box.innerText = currentText;

        boxContainer.appendChild(box);
    }
}
function addeventToTickbutDifferent(){
    let isDone = false;
            document.querySelectorAll('.tickBoxAlternate').forEach(box => 
            {
                box.addEventListener('click', () => 
                    {
                  
                        if (box.style.backgroundColor === "green"){
                            box.style.backgroundColor = "#393E46";
                            isDone = false;
                            DynamicBools.boolSend(isDone);
                        }
                        else
                        {
                            isDone = true;
                            box.style.backgroundColor = "green";
                            DynamicBools.boolSend(isDone);
                        }
                    }
                );
            }
            )

}
OnLoad.contentRecieve((data) => {
    console.log("onload");
    currentBoxCount = currentBoxCount + data.num
    let text = data.string;
    let boolValue = data.bool
    if (boolValue !== true){
    createBoxes(currentBoxCount, text);
    addeventToTick();
    }else{
        createboxesButDifferent(currentBoxCount, text);
        addeventToTickbutDifferent();
    }
}
    
)

document.getElementById('enter_button').addEventListener('click', async () => {

        //console.log("enter works")
        const text = document.getElementById('textReader').value; 
        console.log(text);
        await saveText(text)
        if (text.length >= 1 ){
        DynamicCount.CountStart();

    DynamicCount.CountReturn((callback) => {
    currentBoxCount = callback
    createBoxes(currentBoxCount, text);
    addeventToTick()
    });
    }} 
);
function saveText(text){
    DynamicContent.ContentSend(text);
}


async function addeventToTick () 
{
    let isDone = false;
            document.querySelectorAll('.tickBox').forEach(box => 
            {
                box.addEventListener('click', () => 
                    {
                  
                        if (box.style.backgroundColor === "green"){
                            box.style.backgroundColor = "#393E46";
                            isDone = false;
                            DynamicBools.boolSend(isDone);
                        }
                        else
                        {
                            isDone = true;
                            box.style.backgroundColor = "green";
                            DynamicBools.boolSend(isDone);
                        }
                    }
                );
            }
            )
        
    

};

const buttonHover = document.getElementById('enter_button')
buttonHover.addEventListener('mouseenter', () => {
    buttonHover.style.backgroundColor = "#1b2027ff" 
});

buttonHover.addEventListener('mouseleave', () => {
    buttonHover.style.backgroundColor = "#222831"
});