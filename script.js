const CENTRE_OUJDA = { lat: 34.6814, lng: -1.9086 };

document.getElementById("year").textContent = new Date().getFullYear();

// Le client a communiqué la ville, pas une adresse exacte.
// Le marqueur indique donc le centre d'Oujda, et non un local vérifié.
const map = L.map("map", {
  scrollWheelZoom: false,
  zoomControl: false
}).setView([CENTRE_OUJDA.lat, CENTRE_OUJDA.lng], 13);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

L.control.zoom({ position: "topright" }).addTo(map);

const marker = L.divIcon({
  className: "aziz-map-marker",
  html: '<span class="marker-pulse"></span><span class="marker-core"></span>',
  iconSize: [28, 28],
  iconAnchor: [14, 14]
});

L.marker([CENTRE_OUJDA.lat, CENTRE_OUJDA.lng], { icon: marker })
  .addTo(map)
  .bindPopup("<strong>Aziz Express</strong><br>Oujda, Maroc<br><small>Zone de service — centre-ville</small>");

const markerStyles = document.createElement("style");
markerStyles.textContent = `
.aziz-map-marker{background:transparent;border:0}
.marker-core{position:absolute;left:8px;top:8px;width:12px;height:12px;border:3px solid #fff;border-radius:50%;background:#2c67b1;box-shadow:0 2px 8px #11213966}
.marker-pulse{position:absolute;inset:0;border-radius:50%;background:#2c67b133;animation:pin-pulse 2s infinite}
@keyframes pin-pulse{0%{transform:scale(.65);opacity:1}100%{transform:scale(1.45);opacity:0}}
`;
document.head.appendChild(markerStyles);

document.getElementById("saveContact").addEventListener("click", () => {
  const vcard = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "FN:Aziz Express",
    "ORG:Aziz Express",
    "TEL;TYPE=WORK,VOICE:+212670908107",
    "EMAIL:azizexpress@gmail.com",
    "ADR;TYPE=WORK:;;Oujda;;;Maroc",
    "NOTE:Service de livraison à Oujda, Maroc",
    "END:VCARD"
  ].join("\r\n");

  const file = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = "aziz-express-contact.vcf";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
});
