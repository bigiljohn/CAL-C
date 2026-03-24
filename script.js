function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) return "😑 Nice try. Can't divide by 0!";
  return a / b;
}

function operate(operator, a, b) {
  a = Number(a);
  b = Number(b);

  if (operator === "+") return add(a, b);
  if (operator === "-") return subtract(a, b);
  if (operator === "*") return multiply(a, b);
  if (operator === "/") return divide(a, b);
}

const display = document.getElementById("display");

let firstNumber = "";
let secondNumber = "";
let operator = "";
let shouldResetDisplay = false;

const numberButtons = document.querySelectorAll(".number");

numberButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    if (shouldResetDisplay) {
      display.textContent = "";
      shouldResetDisplay = false;
    }

    display.textContent += btn.textContent;
  });
});

const operatorButtons = document.querySelectorAll(".operator");

operatorButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    if (display.textContent === "") return;

    if (firstNumber !== "" && operator !== "") {
      // auto evaluate (like 12 + 7 -)
      secondNumber = display.textContent;
      let result = operate(operator, firstNumber, secondNumber);

      display.textContent = roundResult(result);
      firstNumber = display.textContent;
    } else {
      firstNumber = display.textContent;
    }

    operator = btn.textContent;
    shouldResetDisplay = true;
  });
});

document.getElementById("equals").addEventListener("click", () => {
  if (firstNumber === "" || operator === "") return;

  secondNumber = display.textContent;

  let result = operate(operator, firstNumber, secondNumber);

  display.textContent = roundResult(result);

  firstNumber = "";
  secondNumber = "";
  operator = "";
  shouldResetDisplay = true;
});

document.querySelector(".clear").addEventListener("click", () => {
  display.textContent = "0";
  firstNumber = "";
  secondNumber = "";
  operator = "";
});

function roundResult(num) {
  if (typeof num === "string") return num; // error message
  return Math.round(num * 1000) / 1000;
}