const html = document.documentElement;
const bewaard = localStorage.getItem("modus");
const toestelIsDonker = window.matchMedia("(prefers-color-scheme: dark)").matches;
const startDonker = bewaard ? bewaard === "donker" : toestelIsDonker;

html.classList.toggle("dark", startDonker);

document.addEventListener("DOMContentLoaded", () => {
    const knop = document.getElementById("modus-knop");
    if (!knop) return;

    function werkKnopBij(donker) {
        knop.setAttribute("aria-label", donker ? "Schakel naar lichte modus" : "Schakel naar donkere modus");
        knop.setAttribute("aria-pressed", String(donker));
    }

    werkKnopBij(startDonker);

    knop.addEventListener("click", () => {
        const donker = !html.classList.contains("dark");
        html.classList.toggle("dark", donker);
        werkKnopBij(donker);
        localStorage.setItem("modus", donker ? "donker" : "licht");
    });
});