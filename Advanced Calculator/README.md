# Advanced Calculator

![HTML5](https://img.shields.io/badge/HTML5-FF6B00?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Vanilla JS](https://img.shields.io/badge/Vanilla%20JavaScript-F0DB4F?style=for-the-badge&logo=javascript&logoColor=black)

### Project Title
- Advanced Calculator
- A logic-driven calculator that evaluates arithmetic expressions with operator precedence, parentheses, and unary minus using a stack-based parsing pipeline.

### Preview
![Advanced Calculator Preview](./Preview_Image-1.png)
![Advanced Calculator Preview](./Preview_Image-2.png)
![Advanced Calculator Preview](./Preview_Image-3.png)

### Live Demo
[LIVE](https://MullaiVenese03.github.io/HTML-CSS-JS-Logic/Advanced%20Calculator/)

### Features
- Calculator UI with a disabled display and button-driven input
- Supports arithmetic operators: `+`, `-`, `*`, `/`, and `%`
  - `%` is implemented as percentage of the form `(a * b) / 100`
- Correct operator precedence using the Shunting Yard algorithm (infix -> postfix)
- Parentheses support (with validation for mismatched pairs)
- Unary minus support (e.g., `-5`, and cases like `10*-2`)
- Keyboard support:
  - Numbers, `.`, operators (`+ - * / %`)
  - Parentheses `(` and `)`
  - `Enter` to calculate, `Backspace` to delete, `Escape` to clear
- Error handling:
  - Invalid operator sequences and mismatched parentheses show user-facing messages
  - Error message clears the expression after 1.5 seconds
- History stored in `localStorage`:
  - Stored under `calculator_history`
  - History is capped at the latest 20 calculations
  - Double-clicking `=` logs the history to the console
- Backspace (`<=`) and Clear (`C`) controls for direct input editing

### Technologies Used
- HTML5
- CSS3
- JavaScript (vanilla)
- Web Storage (`localStorage`)

### Project Structure
```text
Advanced Calculator/
├─ index.html
├─ README.md
├─ Preview_Image-1.png
├─ Preview_Image-2.png
├─ Preview_Image-3.png
└─ Script/
   ├─ script.js
   └─ style.css
```

### What I Learned
- HTML concepts learned: building a keypad-style UI using button elements and data attributes (`data-ops`) to map operators.
- CSS concepts learned: CSS Grid for the 4-column button layout, hover interactions, and responsive behavior with media queries.
- JavaScript concepts learned:
  - Tokenization of an expression string into numbers/operators
  - Operator precedence handling via the Shunting Yard algorithm
  - Stack-based postfix evaluation
  - Unary minus detection based on position/previous character
  - Validation (operator sequence checks + parentheses balance)
  - Persistent history via `localStorage`
- UI/UX concepts learned: keyboard parity with click input and clear error feedback that resets gracefully.
- Project architecture concepts learned:
  - Treating the expression as a single source of truth (`expression` string)
  - Separating pipeline stages: tokenization -> infix-to-postfix -> evaluation -> UI update

### Challenges Faced
- Handling unary minus correctly without breaking binary subtraction (e.g., `10*-2` vs `10-2`)
- Ensuring operator precedence and parentheses are evaluated in the correct order
- Preventing invalid expressions from reaching evaluation (invalid operator sequences and incomplete input)
- Managing divide-by-zero and other runtime errors in a user-friendly way
- Synchronizing UI state (the display) with the internal `expression` string during editing (backspace/clear)
- Dealing with floating-point output (normalizing results using `toPrecision(12)`)

### How I Solved Them
- Implemented a manual tokenizer (`tokenize(expr)`) that builds numbers token-by-token and detects unary minus based on context.
- Added parentheses validation (`isValidParentheses`) to detect mismatched `(` / `)`.
- Converted infix tokens to postfix with Shunting Yard (`toPostfix(tokens)`) using a precedence map and operator stack.
- Evaluated postfix expressions using a stack (`evaluatePostfix(postfix)`), applying operators from the `operations` table and throwing errors for invalid states (including divide-by-zero).
- Centralized error handling in `handleError(message)` to display a message and reset the expression after 1.5 seconds.
- Kept input editing logic focused:
  - `backSpaceFunction()` trims the expression and updates the display
  - `clearDisplay()` resets the expression cleanly
- Persisted results with `saveToHistory(expression, result)`, storing and capping history in `localStorage`.

### Future Improvements
- Add UI buttons for parentheses (currently parentheses are supported by the keyboard and by the parsing engine, but the UI only exposes arithmetic operators).
- Improve input tolerance (e.g., optional whitespace support).
- Add a dedicated history UI so users can review past calculations in-app (history is currently stored but only console-visible via double-click on `=`).
- Split the script into smaller modules (tokenizer, parser, evaluator, UI/controller) to improve maintainability.
- Add more numeric robustness (e.g., better formatting and clearer behavior for very large/small numbers).

### Installation
1. Clone the repository.
2. Open `Advanced Calculator/index.html` in your browser.

### Author
- Mullai Venese - [MullaiVenese03](https://github.com/MullaiVenese03)
- Repository: [HTML-CSS-JS-Logic](https://github.com/MullaiVenese03/HTML-CSS-JS-Logic)