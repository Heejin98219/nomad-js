navigator.geolocation.getCurrentPosition(onGeoOK, onGeoError);

function onGeoOK(position) {
  const lat = position.coords.latitude;
  const lng = position.coords.longitude;
  fetch(url);
}

function onGeoError() {}
