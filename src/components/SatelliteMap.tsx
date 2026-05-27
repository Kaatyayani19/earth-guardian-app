import { Map } from 'lucide-react';
import { MonitoringAspect } from '@/types/monitoring';
import { Button } from '@/components/ui/button';
import { useState } from "react";
import { MapContainer, TileLayer, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";

interface SatelliteMapProps {
  aspect: MonitoringAspect;
  setSelectedRegion: (region: string) => void;
}

export function SatelliteMap({ setSelectedRegion }: SatelliteMapProps) {

  const [showMap, setShowMap] = useState(false);

  const [satelliteImage, setSatelliteImage] = useState<string | null>(null);
  const [preImage, setPreImage] = useState<string | null>(null);
  const [maskImage, setMaskImage] = useState<string | null>(null);

  const [lat, setLat] = useState<number | null>(null);
  const [lon, setLon] = useState<number | null>(null);

  const [forest, setForest] = useState<number | null>(null);
  const [deforest, setDeforest] = useState<number | null>(null);

  function LocationSelector({ onSelect }: any) {
    useMapEvents({
      click(e) {
        const { lat, lng } = e.latlng;
        onSelect(lat, lng);
      },
    });
    return null;
  }

  function sendToBackend(lat: number, lon: number) {
    fetch("https://web-production-0f7af.up.railway.app/predict", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ lat, lon }),
    })
      .then(res => res.json())
      .then(data => {
        setSatelliteImage(`data:image/png;base64,${data.image}`);
        setPreImage(`data:image/png;base64,${data.preprocessed}`);
        setMaskImage(`data:image/png;base64,${data.mask}`);

        setForest(data.deforestation);
        setDeforest(data.forest);
      });
  }

  return (
    <div className="grid grid-cols-3 gap-6">

      {/* LEFT */}
      <div className="flex flex-col gap-6">

        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20">
          <h3 className="text-lg font-semibold mb-3 text-white">Select Location</h3>

          {showMap ? (
            <MapContainer center={[28.6, 77.2]} zoom={5} style={{ height: "250px" }}>
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              <LocationSelector
                onSelect={(lat: number, lon: number) => {
                  setShowMap(false);
                  setLat(lat);
                  setLon(lon);

                  fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`)
                    .then(res => res.json())
                    .then(data => {
                      const region =
                        data.address.state ||
                        data.address.city ||
                        data.address.country;

                      setSelectedRegion(region);
                    });

                  sendToBackend(lat, lon);
                }}
              />
            </MapContainer>
          ) : (
            <Button className="w-full" onClick={() => setShowMap(true)}>
              Select Region
            </Button>
          )}
        </div>

        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20 text-white">
          <h3 className="font-semibold mb-2">Result</h3>
          <p>🌲 Forest: {forest?.toFixed(2)}%</p>
          <p>🔥 Deforestation: {deforest?.toFixed(2)}%</p>
        </div>

        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20 h-48 flex items-center justify-center text-white">
          <h3 className="font-semibold">Historical Trend</h3>
        </div>

      </div>

      {/* RIGHT */}
      <div className="col-span-2 flex flex-col gap-6">

        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20 text-white">
          <h3 className="font-semibold mb-2">Sentinel Image</h3>
          {satelliteImage && <img className="rounded-xl" src={satelliteImage} />}
        </div>

        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20 text-white">
          <h3 className="font-semibold mb-2">Mask</h3>
          {maskImage && <img className="rounded-xl" src={maskImage} />}
        </div>

      </div>

    </div>
  );
}