/* Aziz Express — scripts de la page */
(function () {
  "use strict";

  var CENTRE_OUJDA = { lat: 34.6814, lng: -1.9086 };
  var CONTACT = {
    name: "Aziz Express",
    tel: "+212670908107",
    email: "azizbouhaddane5@gmail.com",
  };

  // Année du pied de page
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  var statusEl = document.getElementById("toolStatus");
  function announce(msg) {
    if (!statusEl) return;
    statusEl.textContent = msg;
    clearTimeout(announce.t);
    announce.t = setTimeout(function () {
      statusEl.textContent = "";
    }, 4000);
  }

  /* ---------- Fiche contact (vCard) ---------- */
  function saveContact() {
    var vcard = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      "FN:" + CONTACT.name,
      "ORG:" + CONTACT.name,
      "TEL;TYPE=WORK,VOICE:" + CONTACT.tel,
      "EMAIL;TYPE=WORK:" + CONTACT.email,
      "ADR;TYPE=WORK:;;;Oujda;;;Maroc",
      "URL:" + location.origin + location.pathname,
      "NOTE:Service de livraison à Oujda\\, Maroc",
      "END:VCARD",
    ].join("\r\n");

    var file = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
    var url = URL.createObjectURL(file);
    var link = document.createElement("a");
    link.href = url;
    link.download = "aziz-express-contact.vcf";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);
    announce("Fiche contact téléchargée.");
  }

  var saveBtn = document.getElementById("saveContact");
  if (saveBtn) saveBtn.addEventListener("click", saveContact);
  document.querySelectorAll("[data-save-contact]").forEach(function (b) {
    b.addEventListener("click", saveContact);
  });

  /* ---------- Partage (si le navigateur le permet) ---------- */
  var shareBtn = document.getElementById("shareSite");
  if (shareBtn && navigator.share) {
    shareBtn.hidden = false;
    shareBtn.addEventListener("click", function () {
      navigator
        .share({
          title: "Aziz Express — Livraison à Oujda",
          text: "Aziz Express, votre service de livraison à Oujda : 06 70 90 81 07",
          url: location.href,
        })
        .catch(function () {
          /* partage annulé */
        });
    });
  }

  /* ---------- Carte : chargée seulement à l'approche ---------- */
  // La ville a été communiquée, pas une adresse exacte :
  // le marqueur indique le centre d'Oujda, et non un local vérifié.
  var mapEl = document.getElementById("map");
  var mapLoaded = false;

  function loadCss(href) {
    var l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = href;
    document.head.appendChild(l);
  }
  function loadScript(src, cb, onError) {
    var s = document.createElement("script");
    s.src = src;
    s.async = true;
    s.onload = cb;
    s.onerror = onError;
    document.body.appendChild(s);
  }

  function mapUnavailable() {
    var span = mapEl.querySelector(".map-fallback span");
    if (span)
      span.innerHTML =
        'Carte indisponible. <a href="https://www.google.com/maps/search/?api=1&amp;query=Oujda%2C%20Maroc" target="_blank" rel="noopener">Ouvrir Oujda dans Google Maps</a>';
  }

  function initMap() {
    if (mapLoaded || !mapEl) return;
    mapLoaded = true;
    var timer = setTimeout(mapUnavailable, 10000);
    loadCss("https://unpkg.com/leaflet@1.9.4/dist/leaflet.css");
    loadScript(
      "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js",
      function () {
        clearTimeout(timer);
        mapEl.innerHTML = "";
        var map = L.map(mapEl, {
          scrollWheelZoom: false,
          zoomControl: false,
          tap: false,
        }).setView([CENTRE_OUJDA.lat, CENTRE_OUJDA.lng], 13);

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          maxZoom: 19,
          attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        }).addTo(map);

        L.control.zoom({ position: "topright" }).addTo(map);

        var icon = L.divIcon({
          className: "aziz-map-marker",
          html: '<span class="marker-pulse"></span><span class="marker-core"></span>',
          iconSize: [30, 30],
          iconAnchor: [15, 15],
        });

        L.marker([CENTRE_OUJDA.lat, CENTRE_OUJDA.lng], {
          icon: icon,
          alt: "Aziz Express — Oujda",
        })
          .addTo(map)
          .bindPopup(
            "<strong>Aziz Express</strong><br>Oujda, Maroc<br><small>Zone de service — centre-ville</small>",
          );
      },
      function () {
        clearTimeout(timer);
        mapUnavailable();
      },
    );
  }

  if (mapEl) {
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(
        function (entries) {
          if (
            entries.some(function (e) {
              return e.isIntersecting;
            })
          ) {
            io.disconnect();
            initMap();
          }
        },
        { rootMargin: "400px 0px" },
      );
      io.observe(mapEl);
    } else {
      initMap();
    }
  }
})();
