
console.log("script loaded");
let num1= ""; 
let num2 = ""; 
let operator=""; 
const screen = document.getElementById("display");
const enter = document.getElementById("enter");
const clear = document.getElementById("clear");
const digits = document.querySelectorAll(".digit");
const op = document.querySelectorAll(".op");



function add(a,b){
    return a + b;
}

function subtract(a,b){
    return a - b;
}

function multiply(a,b){
    return a * b;
}

function divide(a,b){
    return a / b;
}

function operate(num1,operator,num2){
    if(operator === "+"){
        return add(num1,num2);
    }
     if(operator === "-"){
        return subtract(num1,num2);
    }
     if(operator === "/"){
        return divide(num1,num2);
    }
     if(operator === "*"){
        return multiply(num1,num2);
    }
}



digits.forEach((number) =>{
    number.addEventListener("click", () =>{
        //add an if statement to check if an operator has been clicked.
        // if theres no nuimber append if operand than start num2 
        num1 += number.textContent;
        screen.textContent= num1;
    })
})



op.forEach((oper) =>{
    oper.addEventListener("click", () =>{
        
        num1 += oper.textContent;
    })
})



enter.addEventListener("click", () => {
    console.log(operate())
})


clear.addEventListener("click", () => {
     num1= ""; 
     num2 = ""; 
     operator=""; 
     screen.textContent="0";
})

