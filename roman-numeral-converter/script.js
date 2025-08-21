// DOM references
const numberInputEl = document.getElementById("number");
const convertBtnEl = document.getElementById("convert-btn");
const outputEl = document.getElementById("output");

// Constants
const ROMAN_VALUES = [1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1];
const ROMAN_SYMBOLS = ["M", "CM", "D", "CD", "C", "XC", "L", "XL", "X", "IX", "V", "IV", "I"];

// Converts an integer to a Roman numeral string
function toRomanNumeral(number) {
    let romanNumber = "";
    let i = 0;
    while (number > 0) {
        if (number >= ROMAN_VALUES[i]) {
            number -= ROMAN_VALUES[i];
            romanNumber += ROMAN_SYMBOLS[i];
        } else {
            i++;
        }
    }

    return romanNumber;
}

// Click handler: validates input, converts number, updates UI
function onConvert() {
    if (numberInputEl.value.length === 0) {
        outputEl.innerText = "Please enter a valid number";
        return;
    }

    const parsed = parseInt(numberInputEl.value);
    if (parsed < 1) {
        outputEl.innerText = "Please enter a number greater than or equal to 1";
        return;
    }
    if (parsed > 3999) {
        outputEl.innerText = "Please enter a number less than or equal to 3999";
        return;
    }

    const romanNumber = toRomanNumeral(parsed);
    outputEl.innerText = romanNumber;
    numberInputEl.value = "";
}

// Event wiring
numberInputEl.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        convertBtnEl.click();
    }
});
convertBtnEl.addEventListener("click", onConvert);
