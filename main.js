let num1, num2, operator, currentInput = "";
const screen = document.querySelector("#screen");

function addition(a, b) { return a + b; }
function subtraction(a, b) { return a - b; }
function multipication(a, b) { return a * b; }
function division(a, b) { return a / b; }

function operate(operator, a, b) {
    if (operator === "+") { return addition(a, b); } 
    else if (operator === "-") { return subtraction(a, b); } 
    else if (operator === "x") { return multipication(a, b); } 
    else if (operator === "/") { return division(a,b); } 
    else { alert("Error: Invalid Operator"); }
}

function updateDisplay() {
    const numBtn = document.querySelectorAll(".number");
    numBtn.forEach(button => {
        button.addEventListener("click", () => {
            currentInput += button.textContent;
            screen.textContent = currentInput;
            
            if (!operator) { num1 = parseFloat(currentInput); } 
            else { num2 = parseFloat(currentInput); }
        })
    })
}

updateDisplay();
