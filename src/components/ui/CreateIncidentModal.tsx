"use client";

import { useState } from "react";
import { useIncidentsStore } from "@/store/incidentsStore";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

export default function CreateIncidentModal({
  isOpen,
  onClose,
}: Props) {
  const addIncident = useIncidentsStore(
    (state) => state.addIncident
  );

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("medium");

  if (!isOpen) return null;

  const handleCreate = () => {
    if (!title) return;

    addIncident({
      id: crypto.randomUUID(),
      title,
      description,
      priority,
      status: "open",

      lat: 7.1254 + Math.random() * 0.01,
      lng: -73.1198 + Math.random() * 0.01,
    });

    setTitle("");
    setDescription("");
    setPriority("medium");

    onClose();
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(15,23,42,.45)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
        padding: "24px",
      }}
    >
      <div
        style={{
          width: "900px",
          maxWidth: "100%",
          background: "#fff",
          borderRadius: "24px",
          padding: "32px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "24px",
          }}
        >
          <h2
            style={{
              fontSize: "28px",
              fontWeight: 700,
            }}
          >
            Crear incidencia
          </h2>

          <button
            onClick={onClose}
            style={{
              border: "none",
              background: "transparent",
              cursor: "pointer",
              fontSize: "24px",
            }}
          >
            ✕
          </button>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <div>
            <label>Título</label>

            <input
              value={title}
              onChange={(e) =>
                setTitle(e.target.value)
              }
              placeholder="Ingrese un título"
              style={inputStyle}
            />
          </div>

          <div>
            <label>Descripción</label>

            <textarea
              value={description}
              onChange={(e) =>
                setDescription(e.target.value)
              }
              placeholder="Describe la incidencia"
              style={{
                ...inputStyle,
                minHeight: "120px",
                resize: "none",
              }}
            />
          </div>

          <div>
            <label>Prioridad</label>

            <select
              value={priority}
              onChange={(e) =>
                setPriority(e.target.value)
              }
              style={inputStyle}
            >
              <option value="high">Alta</option>
              <option value="medium">Media</option>
              <option value="low">Baja</option>
            </select>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: "12px",
            marginTop: "32px",
          }}
        >
          <button
            onClick={onClose}
            style={{
              padding: "12px 20px",
              borderRadius: "12px",
              border: "1px solid #e5e7eb",
              background: "#fff",
              cursor: "pointer",
            }}
          >
            Cancelar
          </button>

          <button
            onClick={handleCreate}
            style={{
              padding: "12px 20px",
              borderRadius: "12px",
              border: "none",
              background: "#f4b400",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Crear incidencia
          </button>
        </div>
      </div>
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  marginTop: "8px",
  padding: "14px",
  borderRadius: "12px",
  border: "1px solid #e5e7eb",
  outline: "none",
};