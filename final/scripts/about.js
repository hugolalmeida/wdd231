const suggestionForm = document.querySelector("#suggestion-form");

suggestionForm.addEventListener("submit", (event) => {
    suggestionForm.querySelectorAll("input, textarea").forEach((field) => {
        field.value = field.value.trim();
    });

    if (!suggestionForm.reportValidity()) {
        event.preventDefault();
    }
});
