
const num1Input = document.getElementById('num1');
const num2Input = document.getElementById('num2');
const resultSpan = document.getElementById('result');
const historyList = document.getElementById('history');

function calculate(operator) {
    const num1 = parseFloat(num1Input.value.trim());
    const num2 = parseFloat(num2Input.value.trim());

    if (isNaN(num1) || isNaN(num2)) {
        alert("Please enter valid numbers.");
        return;
    }

    let result;
    switch(operator) {
        case '+':
            result = num1 + num2;
            break;
        case '-':
            result = num1 - num2;
            break;
        case '*':
            result = num1 * num2;
            break;
        case '/':
            if (num2 === 0) {
                alert("Cannot divide by zero.");
                return;
            }
            result = num1 / num2;
            break;
        default:
            alert("Invalid operator.");
            return;
    }

    // Update the result
    resultSpan.textContent = result;

    // Add to history
    const historyItem = document.createElement('li');
    historyItem.textContent = `${num1} ${operator} ${num2} = ${result}`;
    historyList.appendChild(historyItem);

    // Optional: Keep only last 10 calculations
    if (historyList.children.length > 10) {
        historyList.removeChild(historyList.firstChild);
    }
}


