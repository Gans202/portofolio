const locatie = [51.2279, 4.5233];

const kaart = L.map("kaart").setView(locatie, 10);
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers'
}).addTo(kaart);
const logo = L.icon({
    iconUrl: "images/Logo.png",
    iconSize: [48, 48],
    iconAnchor: [24, 24],
    popupAnchor: [0, -26]
});
L.marker(locatie, { icon: logo, alt: "Gemeentehuis Wijnegem", title: "Gemeentehuis Wijnegem" })
    .addTo(kaart)
    .bindPopup("Gemeentehuis Wijnegem");