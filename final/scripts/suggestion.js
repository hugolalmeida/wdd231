const suggestionDetails = document.querySelector("#suggestion-details");
const suggestionStatus = document.querySelector("#suggestion-status");
const parameters = new URLSearchParams(window.location.search);
const fields = [
    ["Your name", "name"],
    ["Email address", "email"],
    ["API name", "apiName"],
    ["API documentation URL", "apiUrl"],
    ["Recommendation", "reason"]
];
const values = fields.map(([label, name]) => ({
    label,
    value: parameters.get(name)?.trim() ?? ""
}));

if (values.some(({ value }) => value === "")) {
    suggestionStatus.textContent = "No complete suggestion was submitted. Return to the About page and complete every field.";
} else {
    const list = document.createElement("dl");
    list.className = "suggestion-summary";

    values.forEach(({ label, value }) => {
        const term = document.createElement("dt");
        term.textContent = label;
        const description = document.createElement("dd");
        description.textContent = value;
        list.append(term, description);
    });

    suggestionDetails.append(list);
    suggestionStatus.textContent = "Your suggestion is shown below. This demo does not send it to a server.";
}
