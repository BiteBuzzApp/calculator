//Functions for each operator

function addition(inputOne, inputTwo) {
    return inputOne + inputTwo
};

function subtraction(inputOne, inputTwo) {
    return inputOne - inputTwo
};

function multiplication(inputOne, inputTwo){
    return inputOne * inputTwo
};

function division(inputOne, inputTwo){
    return inputOne / inputTwo
};

//variables for inputs and operator
let inputOne = "";
let operator = null;
let inputTwo = "";

//function that connects these variables to the functions 

function operate(inputOne,operator,inputTwo){
    if (operator === "+"){
        return addition(inputOne,inputTwo)
    }
    else if (operator === "-"){
        return subtraction(inputOne,inputTwo)
    }
    else if (operator === "x"){
        return multiplication(inputOne,inputTwo)
    }
    else if (operator === "/"){
        return division(inputOne,inputTwo)
    }
}

//to differential whether to append or not after = is pressed
let clearAnswer = false

//connect buttons to input values

const numberButtons = document.querySelectorAll(".numbers")
numberButtons.forEach((button) => {
    button.addEventListener("click", () => {
        if (clearAnswer === true ) {
            inputOne = ""
            clearAnswer = false
        }
        if (operator === null){
         inputOne += button.textContent
         display.textContent = inputOne
        }
        else {
            inputTwo += button.textContent
            display.textContent = inputTwo

        }
    })
})

const operatorButtons = document.querySelectorAll(".operators")
operatorButtons.forEach((button) => {
    button.addEventListener("click", () => {

        if (inputOne === "") return;

        if (operator === null) {
            operator = button.textContent
            clearAnswer = false
        }
        else if (inputOne !== "" && operator !== null && inputTwo !== "") {
            evaluate()
            if (inputOne!== ""){
            operator = button.textContent
            clearAnswer = false
            }
        }
        else if (inputOne !== "" && operator !== null && inputTwo === "") {
            operator = button.textContent
            
        }
    })
})

const equals = document.querySelector(".equal")
equals.addEventListener("click", () => {
        if (inputOne !== "" && operator !== null && inputTwo !== ""){
            evaluate()
            operator = null
            clearAnswer = true
        }
    })


const display = document.querySelector(".display")

//To make chaining multiple operations together and dispaly results
function evaluate () {
    if (inputOne !== "" && operator === "/" && Number(inputTwo) === 0){
        display.textContent = "undefined dummy"
        inputOne = ""
        operator = null
        inputTwo = ""
    }

    else {
    let result = operate(Number(inputOne), operator, Number(inputTwo))
    result = Math.round(result * 1000) / 1000
    display.textContent = result
    inputOne = result
    inputTwo = ""
    }
}

//clear button 

const clearButton = document.querySelector(".clear")
clearButton.addEventListener("click", () => {
    inputOne = ""
    inputTwo = ""
    operator = null
    display.textContent = ""
    clearAnswer = false
})

