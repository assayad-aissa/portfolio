document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        document.activeElement.blur();
    }
});

const jaarElement = document.querySelector("[data-jaar]");
if (jaarElement) {
    jaarElement.textContent = new Date().getFullYear();
}