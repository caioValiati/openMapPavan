import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import "./App.css";

function App() {
  return (
    <MapContainer
      center={[-17.786140771836394, -50.96178400183765]}
      zoom={13}
      scrollWheelZoom={false}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={[-17.786140771836394, -50.96178400183765]}>
        <Popup>This is a popup</Popup>
      </Marker>
    </MapContainer>
  );
}

export default App;
