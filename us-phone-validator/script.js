// DOM references
const userInputEl = document.getElementById("user-input");
const checkBtnEl = document.getElementById("check-btn");
const clearBtnEl = document.getElementById("clear-btn");
const resultsEl = document.getElementById("results-div");

// Constants
const PHONE_PATTERNS = [
    /^1 \d{3}-\d{3}-\d{4}$/,     // 1 555-555-5555
    /^1 \(\d{3}\) \d{3}-\d{4}$/, // 1 (555) 555-5555
    /^1\(\d{3}\)\d{3}-\d{4}$/,   // 1(555)555-5555
    /^1 \d{3} \d{3} \d{4}$/,     // 1 555 555 5555
    /^\d{10}$/,                  // 5555555555
    /^\d{3}-\d{3}-\d{4}$/,       // 555-555-5555
    /^\(\d{3}\)\d{3}-\d{4}$/,    // (555)555-5555
]; // Supported US phone formats

// Returns true if the input matches any supported US phone pattern
function isValidUSPhone(str) {
    return PHONE_PATTERNS.some((regex) => regex.test(str));
}

// Click handler: validates input, checks phone number, and appends result
function onCheck() {
    const inputValue = userInputEl.value.trim();

    if (inputValue.length === 0) {
        alert("Please provide a phone number");
        return;
    }

    const valid = isValidUSPhone(inputValue);
    const messageEl = document.createElement("p");
    messageEl.innerHTML = `${
        valid ? "Valid" : "Invalid"
    } US number:<br>${inputValue}`;
    messageEl.style.color = valid ? "#008000" : "#FF0000";
    resultsEl.appendChild(messageEl);

    userInputEl.value = "";
}

// Click handler: clears all results from the results container
function onClear() {
    resultsEl.innerHTML = "";
}

// Event wiring
userInputEl.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        checkBtnEl.click();
    }
});
checkBtnEl.addEventListener("click", onCheck);
clearBtnEl.addEventListener("click", onClear);
