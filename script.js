let display = document.getElementById("display");
let buttons = document.querySelectorAll("button");

let current = "";

// Convert symbols to valid JS operators
function formatExpression(expr) {
    return expr
        .replace(/×/g, "*")
        .replace(/÷/g, "/")
        .replace(/−/g, "-");
}

// Calculate result safely
function calculate() {
    try {
        let result = eval(formatExpression(current));
        display.value = result;
        current = result.toString();
    } catch {
        display.value = "0";
        current = "";
    }
}

buttons.forEach(button => {
    button.addEventListener("click", () => {
        let value = button.innerText;

        // CLEAR
        if (value === "AC") {
            current = "";
            display.value = "0";
        }

        // EQUAL
        else if (value === "=") {
            if (current !== "") {
                calculate();
            }
        }

    // BACKSPACE (⌫)
else if (value === "⌫") {
    current = current.slice(0, -1);
    display.value = current || "0";
}

        // PERCENT (%)
        else if (value === "%") {
            if (current !== "") {
                current = (parseFloat(current) / 100).toString();
                display.value = current;
            }
        }

        // OPERATORS (+ - × ÷)
        else if ("+-×÷−".includes(value)) {
            let lastChar = current.slice(-1);

            // Prevent double operators
            if ("+-×÷−".includes(lastChar)) {
                current = current.slice(0, -1) + value;
            } else {
                current += value;
            }

            display.value = current;
        }

        // NUMBERS & DOT
        else {
            current += value;
            display.value = current;
        }
    });
});