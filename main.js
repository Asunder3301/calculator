let num1, num2, operator, currentInput = "";
const screen = document.querySelector("#screen");


//Basic arithmetic functions 
function addition(a, b) { return a + b; }
function subtraction(a, b) { return a - b; }
function multipication(a, b) { return a * b; }
function division(a, b) { return a / b; }

//Calls arithmetic function based on selected operator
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
        });
    });

    const operatorBtn = document.querySelectorAll(".operator");
    operatorBtn.forEach(button => {
        button.addEventListener("click", () => {
            if (button.textContent === "=") {
                if (num1 !== undefined && num2 !== undefined) {
                    let result = operate(operator, num1, num2);
                    screen.textContent = result;

                    //Reset for next calculation
                    num1 = result;
                    num2 = undefined;
                    operator = undefined;
                    currentInput = "";
                }
            } else if (operator !== undefined) {
                let result = operate(operator, num1, num2);
                
                //Allows operations to be preformed on the result
                num1 = result;
                num2 = undefined;
                operator = button.textContent;
                screen.textContent = operator;
                currentInput = "";
            } else {
                    operator = button.textContent
                    screen.textContent = operator
                    currentInput = "";
                }
        });
    });

    const functionBtn = document.querySelectorAll(".function");
    functionBtn.forEach(button => {
        button.addEventListener("click", () => {
            if (button.textContent === "AC") {
                //Clears variables and screen
                screen.textContent = "";
                num1 = undefined;
                num2 = undefined;
                operator = undefined;
                currentInput = "";

            }
        });
    });
}

updateDisplay();
