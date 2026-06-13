"use client";

import { useEffect, useRef } from "react";
import mapboxgl from "mapbox-gl";
import { useIncidentsStore } from "@/store/incidentsStore";

import "mapbox-gl/dist/mapbox-gl.css";

mapboxgl.accessToken =
  process.env.NEXT_PUBLIC_MAPBOX_TOKEN || "";

export default function MapboxMap() {
  const mapContainer = useRef<HTMLDivElement | null>(null);

  const incidents = useIncidentsStore(
    (state) => state.incidents
  );

  useEffect(() => {
    if (!mapContainer.current) return;

    const map = new mapboxgl.Map({
      container: mapContainer.current,
      style: "mapbox://styles/mapbox/streets-v12",
      center: [-73.1198, 7.1254],
      zoom: 15,
    });

    incidents.forEach((incident) => {
      const color =
        incident.priority === "high"
          ? "#ef4444"
          : incident.priority === "medium"
          ? "#f4b400"
          : "#22c55e";

      new mapboxgl.Marker({
        color,
      })
        .setLngLat([
          incident.lng,
          incident.lat,
        ])
        .setPopup(
  new mapboxgl.Popup().setHTML(`
    <div>
      <h3>${incident.title}</h3>
      <p>${incident.description}</p>
      <p><strong>Priority:</strong> ${incident.priority}</p>
      <p><strong>Status:</strong> ${incident.status}</p>
    </div>
  `)
)
        .addTo(map);
    });

    return () => map.remove();
  }, [incidents]);

  return (
    <div
      ref={mapContainer}
      style={{
        width: "100%",
        height: "100%",
      }}
    />
  );
}