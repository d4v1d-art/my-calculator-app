const display = document.getElementById("display");
const buttons = document . querySelectorAll("button");
let input = "";

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent;
        if (button.classList.contains("clear")){
            input = "";

            display.textContent = "0";
        }
        else if (button.classList.contains("delete")){
        input = input.slice(0, -1);
        display.textContent = input || "0";    
        }
        else if (button.classList.contains("equals")){
            try {
                const expression = input
                .replace(/×/g, "*")
                .replace(/÷/g, "/")
                .replace(/-/g, "-");
                input = eval(expression).toString();
                display.textContent = input;
            } catch {
                display.textContent = "Error";
                input = "";
            }
        }
        else{
            input += value;
            display.textContent = input;
        }
    });
});
