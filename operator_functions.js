
console.log("script loaded");
let num1= ""; 
let num2 = ""; 
let operator=""; 
let result="";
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
        if(operator === ""){
            num1 += number.textContent;
            screen.textContent= num1;
        }else{
            num2 += number.textContent;
            screen.textContent= num2;
        }
            
    })
})



op.forEach((oper) =>{
    oper.addEventListener("click", () =>{
        if(num2 === ""){
            operator = oper.textContent;
        }else{
            let result = operate(Number(num1),operator,Number(num2));
            screen.textContent = result;
            num1 = result;
            num2="";
            operator = oper.textContent;
        } 
    })
})



enter.addEventListener("click", () => {
    screen.textContent = operate(Number(num1),operator,Number(num2));
    
})


clear.addEventListener("click", () => {
     num1= ""; 
     num2 = ""; 
     operator=""; 
     screen.textContent="0";
})

