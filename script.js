async function calculate() {
    let num1 = document.getElementById("num1").value;
    let num2 = document.getElementById("num2").value;
    let operator = document.getElementById("operator").value;
    let result = document.getElementById("result");

    if (num1 === "" || num2 === "") {
        result.innerText = "Please enter both numbers";
        return;
    }

    try {
        let response = await fetch(
            "/calculate?a=" + encodeURIComponent(num1) +
            "&b=" + encodeURIComponent(num2) +
            "&op=" + encodeURIComponent(operator)
        );

        let data = await response.json();

        if (!response.ok) {
            result.innerText = data.error || "Calculation failed";
            return;
        }

        result.innerText = "Result: " + data.result;
    }
    catch (error) {
        result.innerText = "Cannot connect to backend";
    }
}
