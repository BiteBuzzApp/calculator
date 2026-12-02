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
const operator = null;
let inputTwo = "";

//function that connects these variables to the functions 
// 1=add, 2=subtract, 3=multiply, 4=divide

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

//console.log(operate(1,4,1))

//connect buttons to input values
const numberButtons = document.querySelectorAll(".numbers")

numberButtons.forEach((button) => {
    button.addEventListener("click", () => {
        if (operator === null){
         inputOne += button.textContent
        }
        else {
            inputTwo += button.textContent
        }
        console.log(inputOne)
        console.log(inputTwo)
    })
})

