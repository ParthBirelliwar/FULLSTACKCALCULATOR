function calculate() {
    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);
    let op = document.getElementById("operator").value;
    let result = document.getElementById("result");

    if (
        document.getElementById("num1").value === "" ||
        document.getElementById("num2").value === ""
    ) {
        result.innerText = "Please enter both numbers";
        return;
    }

    let answer;

    switch (op) {
        case "+":
            answer = a + b;
            break;

        case "-":
            answer = a - b;
            break;

        case "*":
            answer = a * b;
            break;

        case "/":
            if (b === 0) {
                result.innerText = "Cannot divide by zero";
                return;
            }
            answer = a / b;
            break;
    }

    result.innerText = "Result: " + answer;
}
