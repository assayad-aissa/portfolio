const map = L.map("map").setView([51.2515, 4.4975], 11);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 14,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

const logo = L.icon({
    iconUrl: "assets/images/updated-logo.svg",
    iconSize: [80, 42],
    iconAnchor: [40, 42],
    popupAnchor: [0, -44],
    className: "bg-white rounded-lg p-1.5 shadow-md border-2 border-sky-600"
});

L.marker([51.2525, 4.4977], {
    icon: logo,
    alt: "Logo van Aïssa Assayad op de kaart van Schoten",
    title: "2900 Schoten"
})
    .addTo(map)
    .bindPopup("2900 Schoten, Antwerpen")
    .openPopup();