let count = 0;

const counterDisplay = document.getElementById("counter");
const increaseBtn = document.getElementById("increase");
const decreaseBtn = document.getElementById("decrease");
const resetBtn = document.getElementById("reset");

function updateDisplay() {
    counterDisplay.textContent = count;

    // Optional: change color based on value
    if (count > 0) counterDisplay.style.color = "green";
    else if (count < 0) counterDisplay.style.color = "red";
    else counterDisplay.style.color = "black";
}

increaseBtn.addEventListener("click", () => {
    count++;
    updateDisplay();
});

decreaseBtn.addEventListener("click", () => {
    count--;
    updateDisplay();
});

resetBtn.addEventListener("click", () => {
    count = 0;
    updateDisplay();
});
