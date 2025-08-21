// DOM references
const changeOutputEl = document.getElementById("change-due");
const cashInputEl = document.getElementById("cash");
const purchaseBtnEl = document.getElementById("purchase-btn");
const registerEl = document.getElementById("cash-drawer");
const priceEl = document.getElementById("item-price");

const DENOM_VALUE = {
    // Face value for each denomination
    PENNY: 0.01,
    NICKEL: 0.05,
    DIME: 0.1,
    QUARTER: 0.25,
    ONE: 1,
    FIVE: 5,
    TEN: 10,
    TWENTY: 20,
    "ONE HUNDRED": 100,
}; // Immutable denomination mapping

const DISPLAY_NAMES = {
    // Friendly names for UI display
    PENNY: "Pennies",
    NICKEL: "Nickels",
    DIME: "Dimes",
    QUARTER: "Quarters",
    ONE: "Ones",
    FIVE: "Fives",
    TEN: "Tens",
    TWENTY: "Twenties",
    "ONE HUNDRED": "Hundreds",
}; // Immutable display-name mapping

// Price and drawer state
let itemPrice = 1.87;
let cashInDrawer = [
    // Current cash in the drawer (mutable state)
    ["PENNY", 1.01],
    ["NICKEL", 2.05],
    ["DIME", 3.1],
    ["QUARTER", 4.25],
    ["ONE", 90],
    ["FIVE", 55],
    ["TEN", 20],
    ["TWENTY", 60],
    ["ONE HUNDRED", 100],
]; // Each entry: [denomination, total amount]

// Initial render: show price and drawer headings
priceEl.innerHTML = `<p><strong>Total: $${itemPrice}</p>`;
registerEl.innerHTML += `<p><strong>Change in drawer:</p>`;

// Initial render: list each denomination and its total in the drawer
cashInDrawer.forEach((currency) => {
    registerEl.innerHTML += `<p id=${currency[0].split(" ").join("-")}>${
        DISPLAY_NAMES[currency[0]]
    }: $${currency[1]}</p>`;
});

// Computes change to return using a greedy approach (mutates cashInDrawer)
function computeChange(changeDue) {
    let change = [];
    for (let i = cashInDrawer.length - 1; i >= 0; i--) {
        let usedCount = 0;
        while (
            changeDue - denomValue[cashInDrawer[i][0]] >= 0 &&
            cashInDrawer[i][1] >= DENOM_VALUE[cashInDrawer[i][0]]
        ) {
            changeDue = Math.round((changeDue - DENOM_VALUE[cashInDrawer[i][0]]) * 100) / 100;
            cashInDrawer[i][1] = Math.round((cashInDrawer[i][1] - DENOM_VALUE[cashInDrawer[i][0]]) * 100) / 100;
            usedCount++;
        }
        if (usedCount > 0)
            change.push([
                cashInDrawer[i][0],
                Math.round(DENOM_VALUE[cashInDrawer[i][0]] * usedCount * 100) /
                    100,
            ]);
    }
    return change;
}

// Click handler: processes purchase, computes change, and updates UI
function onPurchase() {
    if (cashInputEl.value === "") {
        return;
    }
    if (cashInputEl.value < itemPrice) {
        alert("Customer does not have enough money to purchase the item");
        cashInputEl.value = "";
        return;
    } else if (Number(cashInputEl.value) === itemPrice) {
        changeOutputEl.innerHTML = "<p>No change due - customer paid with exact cash</p>";
        cashInputEl.value = "";
        return;
    }

    const changeDue = Math.round((cashInputEl.value - itemPrice) * 100) / 100;
    const currentTotal = Math.round(cashInDrawer.reduce((acc, el) => acc + el[1], 0) * 100) / 100;
    const changeGiven = computeChange(changeDue);
    const totalChange = Math.round(changeGiven.reduce((acc, el) => acc + el[1], 0) * 100) / 100;

    if (totalChange !== changeDue) {
        changeOutputEl.innerHTML = "<p>Status: INSUFFICIENT_FUNDS</p>";
        return;
    } else if (currentTotal === changeDue) {
        changeOutputEl.innerHTML = "<p>Status: CLOSED</p>";
        changeGiven
            .sort((a, b) => DENOM_VALUE[b[0]] - DENOM_VALUE[a[0]])
            .forEach(
                ([name, amount]) =>
                    (changeOutputEl.innerHTML += `<p>${name}: $${amount}</p>`)
            );
        return;
    }

    changeOutputEl.innerHTML = "<p>Status: OPEN</p>";
    changeGiven.forEach(
        ([name, amount]) =>
            (changeOutputEl.innerHTML += `<p>${name}: $${amount}</p>`)
    );

    cashInDrawer.forEach((currency) => {
        document.getElementById(
            currency[0].split(" ").join("-")
        ).textContent = `${DISPLAY_NAMES[currency[0]]}: $${currency[1]}`;
    });

    cashInputEl.value = "";
}

// Event wiring
cashInputEl.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        purchaseBtnEl.click();
    }
});
purchaseBtnEl.addEventListener("click", onPurchase);
