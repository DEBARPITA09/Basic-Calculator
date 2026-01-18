const buttonsEl = document.querySelectorAll("button"); //all buttons are taken into the resultant nodelist.
inputFieldEl = document.getElementById("result");
for(let i =0; i<buttonsEl.length; i++)
{
    buttonsEl[i].addEventListener("click", ()=>{
        //console.log(buttonsEl[i].textContent);
        const buttonValue = buttonsEl[i].textContent; //buttonValue is given the value like if u click '1' then buttonValue=1
        if(buttonValue === "C")
        {
            clearResult(); 
        }
        else if(buttonValue === "=")
        {
            calculateResult();
        }
        else if(buttonValue === "x")
        {
            removeLastChar();
        }
        else 
        {
            appendValue(buttonValue);
        }
    })
}

function clearResult(){
    inputFieldEl.value="";
}

function calculateResult() {
    inputFieldEl.value = eval(inputFieldEl.value); //eval function - evaluates the entire string of characters as a mathematical problem statement. like "8*9" is evaluated to 72 by eval()

}

function appendValue(buttonValue) {
    inputFieldEl.value += buttonValue;
}

function removeLastChar() {
    inputFieldEl.value = inputFieldEl.value.substring(0,inputFieldEl.value.length-1);

}