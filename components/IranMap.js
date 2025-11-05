import { MapContainer, TileLayer, GeoJSON } from 'react-leaflet';
import { useEffect, useState } from 'react';

export default function IranMap() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch('/iran.geojson')
      .then((r) => r.json())
      .then((json) => setData(json))
      .catch(() => setData(null));
  }, []);

  return (
    <div style={{ height: '80vh', width: '100%', borderRadius: 8, overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.1)' }}>
      <MapContainer center={[32.0, 53.0]} zoom={5} style={{ height: '100%', width: '100%' }} scrollWheelZoom>
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {data && (
          <GeoJSON
            data={data}
            style={{ color: '#d33', weight: 2, fillOpacity: 0.2 }}
          />
        )}
      </MapContainer>
    </div>
  );
}
