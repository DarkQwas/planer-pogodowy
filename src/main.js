import L from 'leaflet';
import './style.css';
import 'leaflet/dist/leaflet.css'

import { fetchCurrentWeather } from './modules/api.js';
import { addGoal } from './modules/storage.js';
import { renderGoalsList } from './components/goalsList.js';
import { formatCoords } from './utils/format.js';
import { getNote } from './modules/getNote.js';

const map = L.map('map').setView([0, 0],  2);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

let marker = null;

const infoEl = document.getElementById('weather-info');
const noteInput = document.getElementById('note-input');
const addBtn = document.getElementById('add-goal-btn');
const goalsListEl = document.getElementById('goals-list');
const emptyTextEl = document.getElementById('empty-goals-text');
const panel = document.getElementById('side-panel');
const toggleBtn = document.getElementById('panel-toggle');

let selectedPlace = null;

map.on('click', async (e) => {
    const { lat, lng } = e.latlng;

    infoEl.textContent = 'Ładowanie pogody...';
    addBtn.disabled = true;
    selectedPlace = null;

    try {
        const weather = await fetchCurrentWeather(lat, lng);

        selectedPlace = {
            lat,
            lng,
            temperature: weather.temperature,
            code: weather.code
        };

        const desc = getNote(weather.code);

        infoEl.innerHTML = `
            <p>Temperatura: ${weather.temperature} °C</p>
            <p>Pogoda: ${getNote(weather.code)}</p>
            <p>${formatCoords(lat, lng)}</p>
        `;

        const popupHtml = `
        <div style="min-width:120px">
        <div><strong>Temperatura:</strong> ${weather.temperature} °C</div>
        <div><strong>Pogoda:</strong> ${desc}</div>
      </div>
      `;

        const weatherNote = `
        ${weather.temperature}
    `;

    if (!marker) {
      marker = L.marker([lat, lng]).addTo(map);
      marker.bindPopup(popupHtml, { closeButton: false }).openPopup();
    } else {
      marker.setLatLng([lat, lng]);

      const pop = marker.getPopup();
      if (pop) {
        pop.setContent(popupHtml);
        marker.openPopup();
      } else {
        marker.bindPopup(popupHtml, { closeButton: false }).openPopup();
      }
    }

    addBtn.disabled = false;
  } catch (error) {
    infoEl.textContent = 'Nie udało się pobrać pogody:';
    console.error(error);
  }
});

addBtn.addEventListener('click', () => {
    if (!selectedPlace) return;

    const note = noteInput.value.trim();

    addGoal({
        ...selectedPlace,
        note
    });

    noteInput.value = '';
    selectedPlace = null;
    addBtn.disabled = true;

    renderGoalsList(goalsListEl, emptyTextEl);
})

if (toggleBtn && panel) {
    toggleBtn.addEventListener('click', () => {
        panel.classList.toggle('open');
    });
}