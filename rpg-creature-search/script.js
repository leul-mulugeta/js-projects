// API endpoints
const CREATURES_API_URL = "https://rpg-creature-api.freecodecamp.rocks/api/creatures";
const CREATURE_API_URL = "https://rpg-creature-api.freecodecamp.rocks/api/creature/";

// DOM references
const formEl = document.querySelector("form");
const searchInputEl = document.getElementById("search-input");
const searchBtnEl = document.getElementById("search-button");

const creatureNameEl = document.getElementById("creature-name");
const creatureIdEl = document.getElementById("creature-id");
const creatureWeightEl = document.getElementById("weight");
const creatureHeightEl = document.getElementById("height");
const creatureTypesEl = document.getElementById("types");

// Stat elements map
const creaturesStatsEls = {
    hp: document.getElementById("hp"),
    attack: document.getElementById("attack"),
    defense: document.getElementById("defense"),
    "special-attack": document.getElementById("special-attack"),
    "special-defense": document.getElementById("special-defense"),
    speed: document.getElementById("speed"),
};

// Clears all displayed creature info and stats
const resetStats = () => {
    creatureNameEl.textContent = "";
    creatureIdEl.textContent = "";
    creatureWeightEl.textContent = "";
    creatureHeightEl.textContent = "";
    creatureTypesEl.innerHTML = "";
    for (const stat in creaturesStatsEls) {
        creaturesStatsEls[stat].textContent = "";
    }
};

// Click handler: fetches creature by name/id and updates the UI
const onSearch = async () => {
    const input = searchInputEl.value.trim().toLowerCase();
    if (!input) {
        return;
    }

    try {
        const res = await fetch(CREATURE_API_URL + input);
        if (!res.ok) {
            alert("Creature not found");
            resetStats();
            return;
        }

        const creatureData = await res.json();

        creatureNameEl.textContent = creatureData.name.toUpperCase();
        creatureIdEl.textContent = `#${creatureData.id}`;
        creatureWeightEl.textContent = `Weight: ${creatureData.weight}`;
        creatureHeightEl.textContent = `Height: ${creatureData.height}`;

        creatureTypesEl.innerHTML = "";
        creatureData.types.forEach((type) => {
            const span = document.createElement("span");
            span.textContent = type.name.toUpperCase();
            creatureTypesEl.appendChild(span);
        });

        creatureData.stats.forEach((stat) => {
            creaturesStatsEls[stat.name].textContent = stat.base_stat;
        });
    } catch (err) {
        alert("Creature not found");
        resetStats();
    }
};

// Event wiring
formEl.addEventListener("submit", (event) => {
    event.preventDefault();
});
searchBtnEl.addEventListener("click", onSearch);
