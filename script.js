////////////////////////////////
// VARIABLES
let numberA = null;
let operationSymbol = null;
let numberB = null;
let resetState = false;

//alternative: use 'shunting yard algorithm', heres: empty array
let tempArray = [];

////////////////////////////////
// CONNECTION TO DOM TREE
const displayInput = document.querySelector("#displayInput");
const displayOutput = document.querySelector("#displayOutput");
const numbers = document.querySelectorAll(".number");
const operations = document.querySelectorAll(".operation");

////////////////////////////////
// Listeners -- NumberButtons
numbers.forEach(number => {
    number.addEventListener('click', () =>{

        let num = number.textContent;

        pushDigit(num);
        showArray();
    });
});
// Listeners -- OperationButtons
operations.forEach(operation => {
    operation.addEventListener('click', () =>{

        // Event: user inputs actions before operator precedence
        if(operation.textContent === "Del"){ return delBtn();      }
        if(operation.textContent === "AC") { return allClearBtn(); }
        if(tempArray.length === 0)         { return;               }
        
        if(operation.textContent === "=")  {
            if(numberA == null) { return; }
            numberB = getNum();
            displayOutput.value = operate(numberA, operationSymbol, numberB);
            return;
        }

        numberA = getNum();
        operationSymbol = operation.textContent;
        showArray();

    });
});

////////////////////////////////
// Array utilities: use like a stack
function showArray(){
    let text = "";
    if(numberA !== null) {
        text = numberA + " " + operationSymbol + " ";
    }
    displayInput.value = text + tempArray.join("");
}
function delBtn(){
    tempArray.pop();
    showArray();
}
function pushDigit(digit){

    //Event: the decimal exists already
    if(digit === "." && tempArray.includes(".")) { return; }

    //Event: the first decimal
    if(digit === "." && tempArray.length === 0)  { tempArray.push("0"); }

    //Event: the leading 0, try{0...01} -> should be 1 digit in length
    if(tempArray.length === 1 && tempArray[0] === "0" && digit !== ".") { tempArray.pop(); }

    tempArray.push(digit);
}
function getNum(){
    //package the number
    const getNum = tempArray.join("");

    //empty the bucket
    tempArray = [];
    return getNum;
}
//reset the stack && state
function allClearBtn(){
    tempArray = [];

    numberA = null;
    operationSymbol = null;
    numberB = null;

    displayInput.value = "";
    displayOutput.value = "";
    showArray();
}
////////////////////////////////
////////////////////////////////
// FUNCTIONS -- From Assignment
function add(a, b)     { return a + b; }
function subtract(a, b){ return a - b; }
function multiply(a, b){ return a * b; }
function divide(a, b)  { return a / b; }

function operate(a, operationSymbol, b){
    let result;
    a = Number(a);
    b = Number(b);

    switch(operationSymbol){
        case "+":
            result = add(a, b);
            break;

        case "-":
            result = subtract(a, b);
            break;

        case "X":
            result = multiply(a, b);
            break;

        case "÷":
            if(a === 0 || b === 0){
                displayOutput.textContent = "Really?";
            }
            result = divide(a, b);
            break;

        default:  result = "Logic Error";
    }

    return result;
}