
// CREATE MAP

const map = L.map('map').setView([53.4, -7.8], 7);

// DARK MAP TILES


// OPENSTREETMAP BACKGROUND - NO API KEY REQUIRED

L.tileLayer(
    'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 19
    }
).addTo(map);



// IRELAND BOUNDS

const irelandBounds = [
    [51.2, -11.2],
    [55.6, -5.2]
];

map.fitBounds(irelandBounds);


// SAMPLE EVENT DATA

const events = [
    {
        name: "Drift Event",
        type: "drifting",
        location: "Mondello Park",
        lat: 53.2515,
        lng: -6.7455
    },
    {
        name: "Car Meet",
        type: "meets",
        location: "Dublin",
        lat: 53.3498,
        lng: -6.2603
    },
    {
        name: "Cars & Coffee",
        type: "coffee",
        location: "Cork",
        lat: 51.8985,
        lng: -8.4756
    },
    {
        name: "Track Day",
        type: "track",
        location: "Kirkistown Circuit",
        lat: 54.455,
        lng: -5.469
    },
    {
        name: "Drifting",
        type: "drifting",
        location: "County Galway",
        lat: 53.288,
        lng: -8.985
    }
];


// MARKER GROUP

const markerGroup = L.layerGroup().addTo(map);

const markers = [];


// CREATE MARKERS

events.forEach(event => {

    const marker = L.circleMarker(
        [event.lat, event.lng],
        {
            radius: 8,
            color: "#c64d32",
            fillColor: "#c64d32",
            fillOpacity: 1,
            weight: 2
        }
    );

    marker.bindPopup(`
        <h3>${event.name}</h3>
        <p>${event.location}</p>
        <p>${event.type.toUpperCase()}</p>
    `);

    markers.push({
        marker: marker,
        type: event.type
    });

    marker.addTo(markerGroup);

});


// FILTER BUTTONS

const filterButtons = document.querySelectorAll(
    '.filter-btn'
);

filterButtons.forEach(button => {

    button.addEventListener('click', () => {

        // REMOVE ACTIVE CLASS FROM ALL BUTTONS

        filterButtons.forEach(btn => {
            btn.classList.remove('active');
        });

        // ACTIVATE CLICKED BUTTON

        button.classList.add('active');

        // GET SELECTED FILTER

        const selectedFilter = button.dataset.filter;

        // SHOW/HIDE MARKERS

        markers.forEach(item => {

            if (
                selectedFilter === 'all' ||
                item.type === selectedFilter
            ) {
                markerGroup.addLayer(item.marker);
            } else {
                markerGroup.removeLayer(item.marker);
            }

        });

    });

});
