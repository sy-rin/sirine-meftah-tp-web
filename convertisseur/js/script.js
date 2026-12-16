// Récupération des éléments HTML
const category = document.getElementById("category");
const amount = document.getElementById("amount");
const fromUnit = document.getElementById("fromUnit");
const toUnit = document.getElementById("toUnit");
const convertBtn = document.getElementById("convertBtn");
const result = document.getElementById("result");

// Les unités disponibles
const units = {
    length: ["Mètre", "Kilomètre", "Centimètre", "Millimètre"],
    weight: ["Kilogramme", "Gramme", "Milligramme", "Tonne"],
    temperature: ["Celsius", "Fahrenheit", "Kelvin"]
};

// Remplir les listes des unités
function updateUnits() {
    const selectedCategory = category.value;

    fromUnit.innerHTML = "";
    toUnit.innerHTML = "";

    units[selectedCategory].forEach(function(unit) {
        fromUnit.innerHTML += `<option value="${unit}">${unit}</option>`;
        toUnit.innerHTML += `<option value="${unit}">${unit}</option>`;
    });
}

// Convertir les longueurs
function convertLength(value, from, to) {
    const factors = {
        "Mètre": 1,
        "Kilomètre": 1000,
        "Centimètre": 0.01,
        "Millimètre": 0.001
    };

    return value * factors[from] / factors[to];
}

// Convertir les poids
function convertWeight(value, from, to) {
    const factors = {
        "Kilogramme": 1,
        "Gramme": 0.001,
        "Milligramme": 0.000001,
        "Tonne": 1000
    };

    return value * factors[from] / factors[to];
}

// Convertir les températures
function convertTemperature(value, from, to) {
    let celsius;

    if (from === "Celsius") {
        celsius = value;
    } else if (from === "Fahrenheit") {
        celsius = (value - 32) * 5 / 9;
    } else {
        celsius = value - 273.15;
    }

    if (to === "Celsius") {
        return celsius;
    } else if (to === "Fahrenheit") {
        return (celsius * 9 / 5) + 32;
    } else {
        return celsius + 273.15;
    }
}

// Lancer la conversion
function convert() {
    const value = parseFloat(amount.value);
    const from = fromUnit.value;
    const to = toUnit.value;

    if (amount.value.trim() === "" || isNaN(value)) {
        result.textContent = "Veuillez saisir une valeur valide.";
        return;
    }

    let convertedValue;

    if (category.value === "length") {
        convertedValue = convertLength(value, from, to);
    } else if (category.value === "weight") {
        convertedValue = convertWeight(value, from, to);
    } else {
        convertedValue = convertTemperature(value, from, to);
    }

    result.textContent = `${value} ${from} = ${Number(convertedValue.toFixed(4))} ${to}`;
}

// Événements
category.addEventListener("change", updateUnits);
convertBtn.addEventListener("click", convert);

// Initialiser les unités au chargement
updateUnits();
