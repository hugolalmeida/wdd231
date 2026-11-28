import { places } from "../data/discover.mjs";

const placesGrid = document.querySelector("#places-grid");

function createPlaceCard(place) {
    const card = document.createElement("article");
    card.className = `discover-card discover-card--${place.id}`;

    const heading = document.createElement("h2");
    heading.textContent = place.name;

    const figure = document.createElement("figure");
    const image = document.createElement("img");
    image.src = place.image;
    image.alt = place.imageAlt;
    image.width = 300;
    image.height = 200;
    image.loading = "lazy";
    image.decoding = "async";

    figure.append(image);

    const address = document.createElement("address");
    address.textContent = place.address;

    const description = document.createElement("p");
    description.textContent = place.description;

    const learnMore = document.createElement("button");
    learnMore.type = "button";
    learnMore.className = "discover-button";
    learnMore.textContent = "Learn more";
    learnMore.setAttribute("aria-label", `Learn more about ${place.name}`);
    learnMore.addEventListener("click", () => {
        const mapUrl = new URL("https://www.google.com/maps/search/");
        mapUrl.searchParams.set("api", "1");
        mapUrl.searchParams.set("query", place.mapQuery);
        window.open(mapUrl, "_blank", "noopener,noreferrer");
    });

    card.append(heading, figure, address, description, learnMore);
    return card;
}

placesGrid.replaceChildren(...places.map(createPlaceCard));

const imageCredits = document.querySelector("#image-credits");
const creditItems = places.map((place) => {
    const item = document.createElement("li");
    const source = document.createElement("a");
    source.href = place.imageSource;
    source.target = "_blank";
    source.rel = "noopener noreferrer";
    source.textContent = `${place.name}: ${place.photographer} · ${place.license}`;
    item.append(source);
    return item;
});
imageCredits.replaceChildren(...creditItems);

const visitMessage = document.querySelector("#visit-message");
const visitStorageKey = "chamberDiscoverLastVisit";
const now = Date.now();
const previousVisitValue = localStorage.getItem(visitStorageKey);
const previousVisit = Number(previousVisitValue);
const millisecondsPerDay = 24 * 60 * 60 * 1000;

if (previousVisitValue === null || !Number.isFinite(previousVisit)) {
    visitMessage.textContent = "Welcome! Let us know if you have any questions.";
} else {
    const elapsed = now - previousVisit;
    if (elapsed < millisecondsPerDay) {
        visitMessage.textContent = "Back so soon! Awesome!";
    } else {
        const days = Math.floor(elapsed / millisecondsPerDay);
        const unit = days === 1 ? "day" : "days";
        visitMessage.textContent = `You last visited ${days} ${unit} ago.`;
    }
}

localStorage.setItem(visitStorageKey, String(now));
