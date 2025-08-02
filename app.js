/*-------------------------------- Constants --------------------------------*/


/*-------------------------------- Variables --------------------------------*/

let firstNum = null;
let secondNum = null;
let opr = null;
let ouput = "";
let num = 0;
let isFirstNum = true;

/*------------------------ Cached Element References ------------------------*/

let numberElement = document.querySelectorAll('.button.number');
let operationElement = document.querySelectorAll('.button.operator');
let equalsElemant = document.querySelector('.button.equals');

let displayElement = document.querySelector('.display');

/*----------------------------- Event Listeners -----------------------------*/

restart();

 numberElement.forEach ((number) => {
    number.addEventListener ( 'click', () => {
        if (num === 0) {
            num = number.textContent
        } else 
            num += number.textContent
        console.log(num);
        displayElement.textContent = num;
  
        if (firstNum === null || firstNum !== null && opr === null){
            firstNum = parseInt(num);
        } else if (secondNum === null || !isFirstNum){
            secondNum = parseInt(num);
        }
    }
    );
 }
 );

  operationElement.forEach ((operation) => {
    operation.addEventListener ( 'click', () => {
        
        console.log(operation.textContent);
        opr = operation.textContent;
        isFirstNum = false;
        num = 0;
        if (opr === "C"){
            restart();
        }
        if (firstNum !== null && secondNum !== null){
            output = calculate();
            firstNum = parseInt(output);
            secondNum = null;
            opr = operation.textContent;
        }
 
    }
    );
 }
 );

 equalsElemant.addEventListener(
    'click', () => {
        console.log(equalsElemant.textContent);
        if (firstNum !== null && secondNum !== null){
            output = calculate();
            console.log(output);
            displayElement.textContent = output;
            firstNum = output;
            secondNum = null;
            opr = null
            output = "";
        }
    }
 )



/*-------------------------------- Functions --------------------------------*/

function calculate () {
    if (opr === "+")
       return firstNum + secondNum; 
    if (opr === "-")
       return firstNum - secondNum; 
    if (opr === "*")
       return firstNum * secondNum; 
    if (opr === "/"){
        if (secondNum === 0){
            displayElement.textContent = "CAN'T DIVIDE BY 0";
        } else
            return firstNum / secondNum;
    } 
    if ( opr === "C"){
        
    }
}

function restart(){
    firstNum = null;
        secondNum = null;
        opr = null;
        output = "";
        displayElement.textContent = "0";
}
