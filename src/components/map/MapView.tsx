"use client";

import MapboxMap from "./MapboxMap";

type Props = {
  onCreate: () => void;
};

export default function MapView({ onCreate }: Props) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        position: "relative",
      }}
    >
      <MapboxMap />

      <button
        onClick={onCreate}
        style={{
          position: "absolute",
          top: "30px",
          right: "30px",
          width: "60px",
          height: "60px",
          borderRadius: "18px",
          border: "none",
          background: "#f4b400",
          fontSize: "30px",
          fontWeight: "bold",
          cursor: "pointer",
          boxShadow: "0 15px 40px rgba(0,0,0,.15)",
          zIndex: 999,
        }}
      >
        +
      </button>
    </div>
  );
}