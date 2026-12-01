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
let inputOne = 0;
const operator = 0;
let inputTwo = 0;

//function that connects these variables to the functions 
// 1=add, 2=subtract, 3=multiply, 4=divide

function operate(inputOne,operator,inputTwo){
    if (operator === 1){
        return addition(inputOne,inputTwo)
    }
    else if (operator === 2){
        return subtraction(inputOne,inputTwo)
    }
    else if (operator === 3){
        return multiplication(inputOne,inputTwo)
    }
    else if (operator === 4){
        return division(inputOne,inputTwo)
    }
}

console.log(operate(1,4,1))