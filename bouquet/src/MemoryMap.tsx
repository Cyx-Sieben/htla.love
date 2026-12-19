import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { config } from "./config";
export default function MemoryMap({ show }: { show: (i: number) => void }) {
  const target = useRef<HTMLDivElement>(null),
    handler = useRef(show);
  handler.current = show;
  useEffect(() => {
    const map = L.map(target.current!, { scrollWheelZoom: false });
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution:
        '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);
    const bounds = L.latLngBounds([]);
    for (const loc of config.locations) {
      const pos = L.latLng(loc.lat, loc.lng);
      bounds.extend(pos);
      const pic = document.createElement("img");
      pic.src = config.photos[loc.photo].src;
      pic.alt = "";
      L.marker(pos, {
        title: loc.label,
        alt: loc.label,
        icon: L.divIcon({
          html: pic,
          className: "photo-pin",
          iconSize: [34, 36],
        }),
      })
        .addTo(map)
        .on("click", () => handler.current(loc.photo));
    }
    if (bounds.isValid())
      map.fitBounds(bounds, { padding: [24, 24], maxZoom: 14 });
    else map.setView([0, 0], 2);
    return () => {
      map.remove();
    };
  }, []);
  return (
    <>
      <p>{config.mapLabel}</p>
      <div className="map-pane" ref={target} />
      <div className="actions">
        {config.locations.map((l) => (
          <button key={l.label} onClick={() => show(l.photo)}>
            {l.label}
          </button>
        ))}
      </div>
    </>
  );
}
