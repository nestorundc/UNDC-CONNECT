"use client";

import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer, Marker, Popup, Polyline } from "react-leaflet";
import L from "leaflet";
import { CarpoolRide } from "@/types";
import { SEDES } from "@/data/undc";

const icon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

export default function CarpoolMap({ rides }: { rides: CarpoolRide[] }) {
  const center: [number, number] = [-13.065, -76.39];
  return (
    <div className="h-[360px] md:h-full min-h-[360px] w-full overflow-hidden rounded-2xl">
      <MapContainer center={center} zoom={12} scrollWheelZoom className="h-full w-full">
        <TileLayer attribution='&copy; OpenStreetMap contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {Object.values(SEDES).map((s) => (
          <Marker key={s.id} position={s.coords} icon={icon}>
            <Popup><strong>{s.nombre}</strong><br />{s.distrito}</Popup>
          </Marker>
        ))}
        {rides.map((r) => (
          <div key={r.id}>
            <Polyline positions={[r.coords, r.destino_coords]} pathOptions={{ color: r.estado === "lleno" ? "#9ca3af" : "#1d4ed8", weight: 4, opacity: 0.7 }} />
            <Marker position={r.coords} icon={icon}>
              <Popup>
                <strong>{r.driver.nombre}</strong><br />
                {r.origen} → {r.destino}<br />
                {r.asientos_disponibles} asientos · S/ {r.precio}
              </Popup>
            </Marker>
          </div>
        ))}
      </MapContainer>
    </div>
  );
}
