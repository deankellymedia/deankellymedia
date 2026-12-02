
console.log("SCENEIRL MAP TEST LOADED");

const map = L.map('map').setView([53.4, -7.8], 7);

// ONLY OPENSTREETMAP - NO CARTO

L.tileLayer(
    'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 19
    }
).addTo(map);

// TEST MARKER

L.circleMarker([53.3498, -6.2603], {
    radius: 9,
    color: '#c64d32',
    fillColor: '#c64d32',
    fillOpacity: 1
}).addTo(map)
.bindPopup("Dublin - SceneIRL");
