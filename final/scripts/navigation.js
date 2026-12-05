export function initializeNavigation() {
    const menuButton = document.querySelector(".menu-toggle");
    const navigation = document.querySelector("#primary-navigation");

    if (!menuButton || !navigation) {
        return;
    }

    menuButton.addEventListener("click", () => {
        const isOpen = navigation.classList.toggle("open");
        menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("keydown", (event) => {
        if (event.key !== "Escape" || !navigation.classList.contains("open")) {
            return;
        }

        navigation.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.focus();
    });
}
