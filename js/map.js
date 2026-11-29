const map = L.map("map").setView([51.25193118312601, 4.498064475595695], 12);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 14,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

const marker = L.marker([51.25193118312601, 4.498064475595695]).addTo(map);
marker.bindPopup("<strong>Aïssa Assayad</strong><br>Schoten, België").openPopup();