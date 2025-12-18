const input = document.getElementById("somInput");
const result = document.getElementById("result");
const usd = document.getElementById("usd");
const eur = document.getElementById("eur");
const cny = document.getElementById("cny");

const kursUsd = 87;
const kursEur = 102;
const kursCny = 12;

input.addEventListener("input", () => {
    const som = input.value;
    if (som === "") {
        result.classList.add("hidden");
    }
    else {
        result.classList.remove("hidden");
        usd.textContent = (som / kursUsd).toFixed(2);
        eur.textContent = (som / kursEur).toFixed(2);
        cny.textContent = (som / kursCny).toFixed(2);
    }
});