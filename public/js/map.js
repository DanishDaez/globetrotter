const mapElement = document.getElementById("map");
const coordinates = JSON.parse(mapElement.dataset.coordinates);
mapboxgl.accessToken = mapElement.dataset.token;
const map = new mapboxgl.Map({
    container: 'map', // container ID
    center: coordinates,
    zoom: 9 // starting zoom
});

 const marker = new mapboxgl.Marker({color: "red"})
  .setLngLat(coordinates)
  .setPopup(new mapboxgl.Popup({offset: 25})
  .setText("Approximate location"))
   .addTo(map);
