import { loadCatalogPreferences, saveCatalogPreferences } from "./storage.js";

let apis = [];
const searchInput = document.querySelector("#api-search");
const categoryFilter = document.querySelector("#category-filter");
const apiList = document.querySelector("#api-list");
const apiCount = document.querySelector("#api-count");
const preferenceStatus = document.querySelector("#preference-status");
const apiDialog = document.querySelector("#api-dialog");
const categoryNames = {
    weather: "Weather",
    entertainment: "Entertainment",
    geography: "Geography",
    development: "Development"
};

function isApiRecord(api) {
    return api !== null
        && typeof api === "object"
        && typeof api.name === "string"
        && typeof api.category === "string"
        && Object.hasOwn(categoryNames, api.category)
        && typeof api.description === "string"
        && typeof api.access === "string"
        && typeof api.docs === "string";
}

function createApiCard(api) {
    const card = document.createElement("article");
    card.className = "api-card";

    const top = document.createElement("div");
    top.className = "api-card-top";

    const category = document.createElement("span");
    category.className = "api-category";
    category.textContent = categoryNames[api.category];

    const access = document.createElement("span");
    access.className = "api-access";
    access.textContent = api.access;

    const heading = document.createElement("h2");
    heading.textContent = api.name;

    const description = document.createElement("p");
    description.textContent = api.description;

    const actions = document.createElement("div");
    actions.className = "api-card-actions";

    const details = document.createElement("button");
    details.className = "api-details";
    details.type = "button";
    details.dataset.apiName = api.name;
    details.textContent = "More details";
    details.setAttribute("aria-haspopup", "dialog");

    const docs = document.createElement("a");
    docs.href = api.docs;
    docs.target = "_blank";
    docs.rel = "noopener noreferrer";
    docs.textContent = "Official documentation";
    docs.setAttribute("aria-label", `${docs.textContent} for ${api.name}`);

    top.append(category, access);
    actions.append(details, docs);
    card.append(top, heading, description, actions);
    return card;
}

function renderApis() {
    const query = searchInput.value.trim().toLowerCase();
    const selectedCategory = categoryFilter.value;
    const filteredApis = apis.filter((api) => {
        const matchesCategory = selectedCategory === "all" || api.category === selectedCategory;
        const searchableText = `${api.name} ${api.description} ${api.category}`.toLowerCase();
        return matchesCategory && searchableText.includes(query);
    });

    apiList.replaceChildren();
    if (filteredApis.length === 0) {
        const emptyState = document.createElement("p");
        emptyState.className = "empty-state";
        emptyState.textContent = "No APIs match your search. Try another name or category.";
        apiList.append(emptyState);
    } else {
        apiList.append(...filteredApis.map(createApiCard));
    }

    apiCount.textContent = `${filteredApis.length} ${filteredApis.length === 1 ? "API" : "APIs"} found`;
}

function savePreferences() {
    try {
        saveCatalogPreferences({
            search: searchInput.value,
            category: categoryFilter.value
        });
        preferenceStatus.textContent = "";
    } catch (error) {
        console.error("Unable to save HAPI catalog preferences.", error);
        preferenceStatus.textContent = "Your catalog preferences could not be saved in this browser.";
    }
}

function showApiDetails(api) {
    document.querySelector("#api-dialog-category").textContent = categoryNames[api.category];
    document.querySelector("#api-dialog-title").textContent = api.name;
    document.querySelector("#api-dialog-description").textContent = api.description;
    document.querySelector("#api-dialog-access").textContent = api.access;

    const docsLink = document.querySelector("#api-dialog-docs");
    docsLink.href = api.docs;
    apiDialog.showModal();
}

async function loadApis() {
    apiCount.textContent = "Loading APIs...";

    try {
        const response = await fetch("data/apis.json");
        if (!response.ok) {
            throw new Error(`Catalog request failed with HTTP ${response.status}`);
        }

        const data = await response.json();
        if (!Array.isArray(data) || !data.every(isApiRecord)) {
            throw new TypeError("The API catalog JSON has an invalid format.");
        }

        apis = data;
        renderApis();
    } catch (error) {
        console.error("Unable to load the API catalog from data/apis.json.", error);
        apiCount.textContent = "The API catalog could not be loaded.";
        const errorMessage = document.createElement("p");
        errorMessage.className = "empty-state";
        errorMessage.textContent = "Catalog data is unavailable. Run this site through a local web server and try again.";
        apiList.replaceChildren(errorMessage);
    }
}

export function initializeCatalog() {
    try {
        const preferences = loadCatalogPreferences();
        searchInput.value = preferences.search;
        categoryFilter.value = preferences.category;
    } catch (error) {
        console.error("Unable to load saved HAPI catalog preferences.", error);
        preferenceStatus.textContent = "Saved preferences could not be loaded; default catalog settings are in use.";
    }

    const requestedCategory = new URLSearchParams(window.location.search).get("category");
    if (requestedCategory && Object.hasOwn(categoryNames, requestedCategory)) {
        categoryFilter.value = requestedCategory;
    }

    searchInput.addEventListener("input", () => {
        renderApis();
        savePreferences();
    });
    categoryFilter.addEventListener("change", () => {
        renderApis();
        savePreferences();
    });
    apiList.addEventListener("click", (event) => {
        const detailsButton = event.target instanceof Element
            ? event.target.closest(".api-details")
            : null;
        if (!detailsButton) {
            return;
        }

        const api = apis.find((item) => item.name === detailsButton.dataset.apiName);
        if (api) {
            showApiDetails(api);
        }
    });
    apiDialog.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            event.preventDefault();
            apiDialog.close();
        }
    });

    loadApis();
}
