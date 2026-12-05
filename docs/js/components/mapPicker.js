// Талбайн form доторх жижиг газрын зураг: дарж байршил сонгоно
import { MAP_DEFAULT_CENTER, MAP_DEFAULT_ZOOM, MAP_FIELD_ZOOM } from "../config.js";
import { createTileLayer } from "./leafletMap.js";

export function renderMapPicker() {
  return `<div id="pickerMap" class="app-picker-map"></div>`;
}

export function initMapPicker(root) {
  const L = window.L;
  const el = root.querySelector("#pickerMap");
  const latInput = root.querySelector("[name=lat]");
  const lngInput = root.querySelector("[name=lng]");
  if (!L || !el || !latInput || !lngInput) return;

  const lat = parseFloat(latInput.value);
  const lng = parseFloat(lngInput.value);
  const hasPoint = Number.isFinite(lat) && Number.isFinite(lng);

  const map = L.map(el).setView(hasPoint ? [lat, lng] : MAP_DEFAULT_CENTER, hasPoint ? MAP_FIELD_ZOOM : MAP_DEFAULT_ZOOM);
  createTileLayer().addTo(map);
  let marker = hasPoint ? L.marker([lat, lng]).addTo(map) : null;

  function setPoint(la, ln) {
    if (marker) marker.setLatLng([la, ln]);
    else marker = L.marker([la, ln]).addTo(map);
  }

  map.on("click", (e) => {
    const la = +e.latlng.lat.toFixed(6);
    const ln = +e.latlng.lng.toFixed(6);
    latInput.value = la;
    lngInput.value = ln;
    setPoint(la, ln);
  });

  // Гараар координат бичихэд marker дагана
  [latInput, lngInput].forEach((inp) =>
    inp.addEventListener("change", () => {
      const la = parseFloat(latInput.value);
      const ln = parseFloat(lngInput.value);
      if (Number.isFinite(la) && Number.isFinite(ln)) {
        setPoint(la, ln);
        map.setView([la, ln], MAP_FIELD_ZOOM);
      }
    }),
  );

  setTimeout(() => map.invalidateSize(), 0);
}
