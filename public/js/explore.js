const searchForm = document.getElementById("stay-search");
const query = document.getElementById("stay-query");
const filters = [...document.querySelectorAll(".explore-filters button")];
const cards = [...document.querySelectorAll("#stay-grid .explore-card")];
const resultCount = document.getElementById("stay-count");
const empty = document.getElementById("stay-empty");
const clearFilters = document.getElementById("stay-clear");
const taxToggle = document.getElementById("stay-tax");
const nightlyPrices = document.querySelectorAll("[data-nightly-price]");
const currency = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
});

function normalizeSearch(value) {
    return value.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
}

function showMatches() {
    const category = filters.find(button => button.getAttribute("aria-pressed") === "true").dataset.category;
    const terms = normalizeSearch(query.value).trim().split(/\s+/u).filter(Boolean);
    let count = 0;

    for (const card of cards) {
        const matchesCategory = !category || card.dataset.category === category;
        const searchable = normalizeSearch(card.dataset.search);
        const matchesSearch = terms.every(term => searchable.includes(term));
        card.hidden = !(matchesCategory && matchesSearch);
        if (!card.hidden) count++;
    }

    resultCount.textContent = `${count} ${count === 1 ? "stay" : "stays"}`;
    empty.hidden = count > 0;
}

function selectCategory(selected) {
    for (const button of filters) {
        button.setAttribute("aria-pressed", String(button === selected));
    }
    showMatches();
}

searchForm.addEventListener("submit", event => {
    event.preventDefault();
    showMatches();
});
query.addEventListener("input", showMatches);

for (const button of filters) {
    button.addEventListener("click", () => selectCategory(button));
    button.disabled = false;
}

clearFilters.addEventListener("click", () => {
    query.value = "";
    selectCategory(filters[0]);
    query.focus();
});

taxToggle.addEventListener("change", () => {
    const multiplier = taxToggle.checked ? 1.18 : 1;
    for (const price of nightlyPrices) {
        price.textContent = currency.format(Number(price.dataset.nightlyPrice) * multiplier);
    }
});

query.disabled = false;
searchForm.querySelector("button").disabled = false;
taxToggle.disabled = false;
