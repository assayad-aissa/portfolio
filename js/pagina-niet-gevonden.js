const scene = document.getElementById("scene-3d");
const cube = document.getElementById("cube-3d");
const pingKnop = document.getElementById("ping-knop");
const pingStatus = document.getElementById("ping-status");

if (scene && cube && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    scene.addEventListener("mousemove", (event) => {
        const rect = scene.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        cube.style.transform = `rotateX(${(-y * 70).toFixed(1)}deg) rotateY(${(x * 70).toFixed(1)}deg)`;
    });

    scene.addEventListener("mouseleave", () => {
        cube.style.transform = "";
    });
}

if (pingKnop && pingStatus) {
    const meldingen = [
        "Pinging pagina... Request timed out (100% packet loss).",
        "Poort 404 op de switch gecontroleerd: kabel ligt eruit.",
        "DNS-server geraadpleegd: zelfs Google kent deze URL niet.",
        "Conclusie: tijd om veilig terug te keren naar de homepagina!"
    ];
    let teller = 0;

    pingKnop.addEventListener("click", () => {
        pingStatus.textContent = meldingen[teller];
        teller = (teller + 1) % meldingen.length;
    });
}