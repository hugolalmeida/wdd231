const PREFERENCES_KEY = "hapi-catalog-preferences";
const categories = ["all", "weather", "entertainment", "geography", "development"];

export function loadCatalogPreferences() {
    const storedPreferences = localStorage.getItem(PREFERENCES_KEY);
    if (storedPreferences === null) {
        return { search: "", category: "all" };
    }

    const preferences = JSON.parse(storedPreferences);
    if (
        preferences === null
        || typeof preferences !== "object"
        || typeof preferences.search !== "string"
        || !categories.includes(preferences.category)
    ) {
        throw new TypeError("Saved HAPI catalog preferences have an invalid format.");
    }

    return preferences;
}

export function saveCatalogPreferences(preferences) {
    localStorage.setItem(PREFERENCES_KEY, JSON.stringify(preferences));
}
