const lightbox = document.getElementById("lightbox");
const groot = document.getElementById("lightbox-afbeelding");
const sluiten = document.getElementById("lightbox-sluiten");

for (const knop of document.querySelectorAll("[data-groot]")) {
    knop.addEventListener("click", () => {
        groot.src = knop.dataset.groot;
        groot.alt = knop.dataset.alt;
        lightbox.showModal();
    });
}

if (sluiten && lightbox) {
    sluiten.addEventListener("click", () => lightbox.close());

    lightbox.addEventListener("click", (gebeurtenis) => {
        if (gebeurtenis.target === lightbox) {
            lightbox.close();
        }
    });
}