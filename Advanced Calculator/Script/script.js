// =========================
// STATE (Single Source)
// =========================
let expression = "";

// =========================
// DOM ELEMENTS
// =========================
const Display = document.querySelector(".display");
const numberButtons = document.querySelectorAll(".num");
const operationButtons = document.querySelectorAll(".operation");
const clearDisplayButton = document.getElementById("clear");
const backSpaceButton = document.getElementById("backSpace");
const equalsButton = document.getElementById("equals");

// =========================
// LOCAL STORAGE (UNCHANGED)
// =========================
const HISTORY_KEY = "calculator_history";

function getHistory() {
  return JSON.parse(localStorage.getItem(HISTORY_KEY)) || [];
}

function saveToHistory(expression, result) {
  const history = getHistory();

  history.push({
    expression,
    result,
    timestamp: new Date().toISOString()
  });

  if (history.length > 20) history.shift();

  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
}

// =========================
// OPERATIONS
// =========================
const operations = {
  "+": (a, b) => a + b,
  "-": (a, b) => a - b,
  "*": (a, b) => a * b,
  "/": (a, b) => {
    if (b === 0) throw new Error("Cannot divide by 0");
    return a / b;
  },
  "%": (a, b) => (a * b) / 100,
};

// =========================
// DISPLAY
// =========================
function updateDisplay() {
  Display.value = expression;
}

// =========================
// INPUT HANDLING
// =========================
function appendNumber(num) {
  const parts = expression.split(/[\+\-\*\/%]/);
  const lastPart = parts[parts.length - 1];

  if (num === "." && lastPart.includes(".")) return;

  if (num === "." && (lastPart === "" || lastPart === "-")) {
    expression += "0.";
  } else {
    expression += num;
  }

  updateDisplay();
}

function appendOperation(op) {
  const lastChar = expression.slice(-1);
  const operators = ["+", "-", "*", "/", "%"];

  if (expression === "") {
    if (op === "-") {
      expression = "-";
      updateDisplay();
    }
    return;
  }

  if (operators.includes(lastChar)) {
    expression = expression.slice(0, -1) + op;
  } else {
    expression += op;
  }

  updateDisplay();
}

function appendParenthesis(p) {
  expression += p;
  updateDisplay();
}

// =========================
// TOKENIZER (FIXED)
// =========================
function tokenize(expr) {
  const tokens = [];
  let num = "";

  for (let i = 0; i < expr.length; i++) {
    const char = expr[i];

    if (!isNaN(char) || char === ".") {
      num += char;
    } else {
      if (num) {
        tokens.push(num);
        num = "";
      }

      // Unary minus support
      if (
        char === "-" &&
        (i === 0 || "()+-*/%".includes(expr[i - 1]))
      ) {
        num = "-";
      } else {
        tokens.push(char);
      }
    }
  }

  if (num) tokens.push(num);

  return tokens;
}

// =========================
// PARENTHESES VALIDATION
// =========================
function isValidParentheses(expr) {
  let count = 0;

  for (let char of expr) {
    if (char === "(") count++;
    if (char === ")") count--;

    if (count < 0) return false;
  }

  return count === 0;
}

// =========================
// SHUNTING YARD
// =========================
function toPostfix(tokens) {
  const precedence = { "+": 1, "-": 1, "*": 2, "/": 2, "%": 2 };
  const output = [];
  const stack = [];

  tokens.forEach(token => {
    if (!isNaN(token)) {
      output.push(token);
    } 
    else if (token === "(") {
      stack.push(token);
    } 
    else if (token === ")") {
      while (stack.length && stack[stack.length - 1] !== "(") {
        output.push(stack.pop());
      }
      stack.pop();
    } 
    else {
      while (
        stack.length &&
        precedence[stack[stack.length - 1]] >= precedence[token]
      ) {
        output.push(stack.pop());
      }
      stack.push(token);
    }
  });

  return [...output, ...stack.reverse()];
}

// =========================
// POSTFIX EVALUATION
// =========================
function evaluatePostfix(postfix) {
  const stack = [];

  postfix.forEach(token => {
    if (!isNaN(token)) {
      stack.push(parseFloat(token));
    } else {
      const b = stack.pop();
      const a = stack.pop();

      if (a === undefined || b === undefined) {
        throw new Error("Invalid Expression");
      }

      const result = operations[token](a, b);
      stack.push(result);
    }
  });

  return stack[0];
}

// =========================
// ERROR HANDLING
// =========================
function handleError(message) {
  Display.value = message;

  setTimeout(() => {
    expression = "";
    updateDisplay();
  }, 1500);
}

// =========================
// CALCULATE
// =========================
function calculate() {
  try {
    if (!expression) return;

    // Invalid operator sequences
    if (/[\+\*\/%]{2,}/.test(expression)) {
      throw new Error("Invalid Expression");
    }

    // Parentheses check
    if (!isValidParentheses(expression)) {
      throw new Error("Mismatched parentheses");
    }

    const tokens = tokenize(expression);

    if (!tokens) throw new Error("Invalid Input");
    if (tokens.length < 3) throw new Error("Incomplete Expression");

    const postfix = toPostfix(tokens);
    const result = evaluatePostfix(postfix);

    const finalResult = Number(result.toPrecision(12)).toString();

    saveToHistory(expression, finalResult);

    expression = finalResult;
    updateDisplay();

  } catch (err) {
    handleError(err.message);
  }
}

// =========================
// BASIC CONTROLS
// =========================
function backSpaceFunction() {
  expression = expression.slice(0, -1);
  updateDisplay();
}

function clearDisplay() {
  expression = "";
  updateDisplay();
}

// =========================
// EVENT LISTENERS
// =========================
numberButtons.forEach(btn => {
  btn.addEventListener("click", () => appendNumber(btn.innerText));
});

operationButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const val = btn.getAttribute("data-ops") || btn.innerText;

    if (val === "(" || val === ")") {
      appendParenthesis(val);
    } else {
      appendOperation(val);
    }
  });
});

equalsButton.addEventListener("click", calculate);
clearDisplayButton.addEventListener("click", clearDisplay);
backSpaceButton.addEventListener("click", backSpaceFunction);

// Console history (as requested)
equalsButton.addEventListener("dblclick", () => {
  console.log(getHistory());
});

// =========================
// KEYBOARD SUPPORT
// =========================
document.addEventListener("keydown", (e) => {
  const key = e.key;

  if (!isNaN(key) || key === ".") appendNumber(key);
  if (["+", "-", "*", "/", "%"].includes(key)) appendOperation(key);

  if (key === "(" || key === ")") appendParenthesis(key);

  if (key === "Enter") {
    e.preventDefault();
    calculate();
  }

  if (key === "Backspace") backSpaceFunction();
  if (key === "Escape") clearDisplay();
});