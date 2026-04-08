# 🧮 Advanced Calculator (JavaScript)

A fully functional calculator built using **vanilla JavaScript**, designed to move beyond basic arithmetic handling into a **structured parsing engine using the Shunting Yard Algorithm**.

This project is not just about UI — it focuses on **understanding how expressions are parsed and evaluated internally**, like a real system.

---
# 🚀 What This Project Does

* Supports basic arithmetic:
  * Addition, Subtraction, Multiplication, Division, Percentage
* Handles **operator precedence correctly**
* Supports **parentheses (nested expressions)**
* Handles **negative numbers (unary minus)**
* Provides **keyboard input support**
* Stores **calculation history in local Storage**
* Implements **error handling and validation**

---
# 🧠 Core Learning (What I Actually Learned)
## 1. Expression Parsing (Biggest Learning)

I learned that:

* A calculator is NOT just `eval()`
* Expressions must be:
   1. Tokenized
   2. Converted (Infix → Postfix)
   3. Evaluated using a stack

### Key Concept:

* **Shunting Yard Algorithm** for operator precedence
* **Stack-based evaluation** for postfix expressions

---
## 2. State Management

```js
let expression = "";
```

* The entire app depends on a **single source of truth**
* UI reflects state - not the other way around

---
## 3. Tokenization (Breaking Input into Meaningful Units)

Converted:
```
"10*-2"
```

Into:
```
["10", "*", "-2"]
```

### Important Learning:  

* Handling **unary minus (-5)** is NOT trivial
* Regex alone is not enough → required manual parsing logic

---
## 4. Stack-Based Thinking

Learned how stacks work in real problems:

* Push numbers
* Pop operands
* Apply operator
* Push result

This is fundamental in:

* Compilers
* Interpreters
* Expression engines

---
## 5. Error Handling (Real UX Thinking)

Instead of silent failures:

* Detect invalid expressions
* Detect mismatched parentheses
* Prevent divide-by-zero
* Reset UI cleanly after errors

---
# ❌ Mistakes I Made (And Why They Matter)

## 1. Used Regex for Parsing (Wrong Approach)

```js
expression.match(...)
```
### Problem:

* Failed for:
  * Negative numbers
  * Parentheses
  * Complex expressions
### Fix:

* Replaced with **manual tokenizer**

---
## 2. No Parentheses Support Initially
### Problem:

```
(2+3)*4 → broken
```
### Fix:

* Implemented **Shunting Yard Algorithm**

---
## 3. Ignored Unary Minus

### Problem:

```
-5+3 → incorrect
10*-2 → incorrect
```
### Fix:

* Added logic to detect **unary minus based on position**

---
## 4. Weak Validation
### Problem:

```
10++5
(10+5
```
### Fix:

* Added:
  * Operator validation
  * Parentheses balance check

---
## 5. Console-Based History (Lazy Implementation)

```js
console.log(history)
```
### Reality:

* Not user-friendly
* Only useful for debugging

(Kept intentionally minimal for now)

---
## 6. Overconfidence in “Working Code”

Initially:

* Code worked for simple cases
* Broke for edge cases
### Lesson:

> If you don’t test edge cases, your code is incomplete.

---
# 🔧 How I Improved the Code

## Before

* Linear evaluation
* Regex-based parsing
* No parentheses support
* No proper validation
## After

* Token-based parsing
* Shunting Yard algorithm
* Postfix evaluation using stack
* Unary minus support
* Structured error handling

---
# 🏗️ Architecture Overview

```
User Input
   ↓
Expression String
   ↓
Tokenizer
   ↓
Infix → Postfix (Shunting Yard)
   ↓
Postfix Evaluation (Stack)
   ↓
Final Result
   ↓
Display + History
```

---
# ⚙️ Key Functions
### 1. Tokenization

Breaks string into tokens
### 2. toPostfix()

Handles operator precedence
### 3. evaluatePostfix()

Computes final result using stack
### 4. calculate()

Controls full pipeline

---
# 🧪 Test Cases (Must Pass)

## ✅ Valid  

```
10+5*2 → 20
(10+5)*2 → 30
-5+3 → -2
10*-2 → -20
(-5+2) → -3
```

## ❌ Invalid

```
10++5 → Error
(10+5 → Error
10+5) → Error
```

---
# ⚠️ Current Limitations (Still Not Perfect)


* ❌ No whitespace handling (`"10 + 5"`)
* ❌ No implicit multiplication (`2(3+4)`)
* ❌ No scientific functions (sin, log)
* ❌ No UI for history
* ❌ All logic in one file (not modular)

---
# 🚀 What I Should Do Next

If I want to level up:
1. Add **whitespace tolerance**
2. Add **implicit multiplication support**
3. Convert into **modular architecture**
4. Add **unit testing (Jest)**
5. Build **UI for history**
6. Expand to **scientific calculator**

---
# 💡 Final Insight

This project taught me:

> Building features is easy.

> Building systems that handle edge cases is what makes you a developer.

---
# 📌 Tech Stack

* HTML
* CSS
* JavaScript (Vanilla)
* Local Storage
---
# 🧑‍💻 Author

- [MullaiVenese](https://github.com/MullaiVenese03) { Full Stack Developer (In Progress) }

---
# 📢 Note

- This is not just a calculator 
- This is my first step into **building real logic-driven applications instead of UI-only projects**.