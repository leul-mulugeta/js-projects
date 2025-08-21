// DOM references
const inputEl = document.getElementById("text-input");
const checkBtnEl = document.getElementById("check-btn");
const resultEl = document.getElementById("result");

// Returns a lowercase, alphanumeric-only version of the input
function cleanInput(str) {
    const regex = /[^a-z0-9]/g;
    return str.toLowerCase().replace(regex, "");
}

// Checks if the given string is a palindrome by reversing it
function isPalindrome(str) {
    let reversedStr = "";
    for (let i = str.length - 1; i >= 0; i--) {
        reversedStr += str[i];
    }
    return str === reversedStr;
}

// Click handler: validates, checks palindrome, updates UI
function onCheck() {
    const cleanedStr = cleanInput(inputEl.value);

    if (cleanedStr.length === 0) {
        alert("Please input a value");
        return;
    }

    const palindrome = isPalindrome(cleanedStr);
    resultEl.innerText = palindrome
        ? `${inputEl.value} is a palindrome.`
        : `${inputEl.value} is not a palindrome.`;
    inputEl.value = "";
}

// Event wiring
inputEl.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        checkBtnEl.click();
    }
});
checkBtnEl.addEventListener("click", onCheck);
