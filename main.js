//Basic arithmetic functions 
function addition(a, b) { return (a + b).toFixed(10); }
function subtraction(a, b) { return (a - b).toFixed(10); }
function multipication(a, b) { return (a * b).toFixed(10); }
function division(a, b) { return (a / b).toFixed(10); }

//Calls arithmetic function based on selected operator
function operate(operator, a, b) {
    if (operator === "+") { return addition(a, b); } 
    else if (operator === "-") { return subtraction(a, b); } 
    else if (operator === "x") { return multipication(a, b); } 
    else if (operator === "/") { return division(a,b); } 
    else { alert("Error: Invalid Operator"); }
}

function updateDisplay() {
    let num1, num2, operator, currentInput = "";
    const screen = document.querySelector("#screen");

    const numBtn = document.querySelectorAll(".number");
    numBtn.forEach(button => {
        button.addEventListener("click", () => {
            //Prevents multiple decimals
            if(button.textContent === "." && currentInput.includes(".")) { return; }
            
            //Prevents user from enetering large numbers
            if(currentInput.length >= 12) { return; }

            currentInput += button.textContent;
            screen.textContent = currentInput;

            if (!operator) { num1 = parseFloat(currentInput); } 
            else { num2 = parseFloat(currentInput); }
        });
    });

    const operatorBtn = document.querySelectorAll(".operator");
    operatorBtn.forEach(button => {
        button.addEventListener("click", () => {
            //Stops user from divinding from zero
            if (operator === "/" && num2 === 0) {
                alert("Error: Can Not Divide By Zero");

                //Reset num2 and input
                num2 = undefined;
                currentInput = "";
                screen.textContent = "/";
                return;
            }

            if (button.textContent === "=") {
                if (num1 !== undefined && num2 !== undefined) {
                    let result = operate(operator, num1, num2);
                    result = parseFloat(result);

                    //Prevents oversized answers
                    if(result.toString().length >= 12) {
                        alert("Error: Answer Is To Big. Try Again");
                        screen.textContent = "";
                        num1 = undefined;
                        num2 = undefined;
                        operator = undefined;
                        currentInput = "";
                        return;
                    }

                    screen.textContent = result;

                    //Reset for next calculation
                    num1 = result;
                    num2 = undefined;
                    operator = undefined;
                    currentInput = "";
                }
            } else if (operator !== undefined) {
                //Allows for mutliple operations to be completed (e.g. 5 + 5 + 5...)
                if (num2 !== undefined) {
                    num1 = operate(operator, num1, num2);
                    num1 = parseFloat(num1);

                    //Prevents oversized answers
                    if(num1.toString().length >= 12) {
                        alert("Error: Answer Is To Big. Try Again");
                        screen.textContent = "";
                        num1 = undefined;
                        num2 = undefined;
                        operator = undefined;
                        currentInput = "";
                        return
                    }
                }

                operator = button.textContent;
                screen.textContent = operator;
                num2 = undefined;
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