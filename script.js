document.addEventListener('DOMContentLoaded', () => {
  const display = document.getElementById('display');
  let currentInput = '';
  let lastInput = '';
  let resultDisplayed = false;

  function calculate(expression) {
    try {
      // Replace multiplication and division symbols with JS operators
      const sanitizedExpression = expression.replace(/×/g, '*').replace(/÷/g, '/');
      // Evaluate expression safely
      // eslint-disable-next-line no-eval
      const evalResult = eval(sanitizedExpression);
      return evalResult;
    } catch {
      return 'Error';
    }
  }

  function updateDisplay(value) {
    display.value = value;
  }

  function clearDisplay() {
    currentInput = '';
    lastInput = '';
    updateDisplay('');
  }

  function appendInput(value) {
    if (resultDisplayed) {
      if (['+', '−', '×', '÷'].includes(value)) {
        currentInput = display.value + value;
      } else {
        currentInput = value;
      }
      resultDisplayed = false;
    } else {
      currentInput += value;
    }
    updateDisplay(currentInput);
  }

  function handleOperator(value) {
    if (currentInput === '') return;
    const lastChar = currentInput.slice(-1);
    if (['+', '−', '×', '÷'].includes(lastChar)) {
      // Replace last operator with new one
      currentInput = currentInput.slice(0, -1) + value;
    } else {
      currentInput += value;
    }
    updateDisplay(currentInput);
  }

  function handleDecimal() {
    // Prevent multiple decimals in the current number
    const parts = currentInput.split(/[\+\−\×\÷]/);
    const lastPart = parts[parts.length - 1];
    if (!lastPart.includes('.')) {
      currentInput += '.';
      updateDisplay(currentInput);
    }
  }

  function handleEqual() {
    if (currentInput === '') return;
    // Replace minus symbol for subtraction
    const expression = currentInput.replace(/−/g, '-');
    const result = calculate(expression);
    updateDisplay(result);
    currentInput = result.toString();
    resultDisplayed = true;
  }

  function handleClear() {
    clearDisplay();
  }

  // Button click handler
  document.querySelector('.calculator-keys').addEventListener('click', (e) => {
    if (!e.target.matches('button')) return;
    const action = e.target.getAttribute('data-action');
    if (!action) return;

    if (!isNaN(action)) {
      appendInput(action);
    } else if (action === '.') {
      handleDecimal();
    } else if (['add', 'subtract', 'multiply', 'divide'].includes(action)) {
      const operatorMap = {
        add: '+',
        subtract: '−',
        multiply: '×',
        divide: '÷',
      };
      handleOperator(operatorMap[action]);
    } else if (action === 'clear') {
      handleClear();
    } else if (action === '=') {
      handleEqual();
    }
  });

  // Keyboard support
  document.addEventListener('keydown', (e) => {
    const key = e.key;
    if ((key >= '0' && key <= '9') || key === '.') {
      appendInput(key);
    } else if (key === '+' || key === '-' || key === '*' || key === '/') {
      const keyMap = {
        '+': '+',
        '-': '−',
        '*': '×',
        '/': '÷',
      };
      handleOperator(keyMap[key]);
    } else if (key === 'Enter' || key === '=') {
      e.preventDefault();
      handleEqual();
    } else if (key === 'Backspace') {
      currentInput = currentInput.slice(0, -1);
      updateDisplay(currentInput);
    } else if (key.toLowerCase() === 'c') {
      handleClear();
    }
  });

  clearDisplay();
});
