
import { useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  useMapEvents
} from "react-leaflet";

import L from "leaflet";

// Fix marker icon
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png"
});

function MapClick({ setLocation }) {
  useMapEvents({
    click(e) {
      setLocation({
        lat: e.latlng.lat,
        lng: e.latlng.lng
      });
    }
  });

  return null;
}

function LocationPicker({ location, setLocation }) {
  const defaultPosition = [26.2235, 50.5876];

  return (
    <div>
      <label>Select Furniture Location</label>

      <MapContainer
        center={defaultPosition}
        zoom={12}
        style={{ height: "350px", width: "100%" }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap"
        />

        <MapClick setLocation={setLocation} />

        {location && (
          <Marker position={[location.lat, location.lng]} />
        )}
      </MapContainer>

      {location && (
        <p>
          Latitude: {location.lat}
          <br />
          Longitude: {location.lng}
        </p>
      )}

      <p>Click on the map to select the furniture location.</p>
    </div>
  );
}

export default LocationPicker;
