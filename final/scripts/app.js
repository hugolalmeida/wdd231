import { initializeNavigation } from "./navigation.js";

document.documentElement.classList.add("js");
initializeNavigation();

document.querySelectorAll("[data-current-year]").forEach((element) => {
    element.textContent = new Date().getFullYear();
});
