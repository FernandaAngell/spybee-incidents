"use client";

import { useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import MapView from "@/components/map/MapView";
import CreateIncidentModal from "@/components/ui/CreateIncidentModal";

export default function Home() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <main
        style={{
          display: "flex",
          height: "100vh",
        }}
      >
        <Sidebar />

        <section
          style={{
            flex: 1,
            position: "relative",
          }}
        >
          <MapView onCreate={() => setOpen(true)} />
        </section>
      </main>

      <CreateIncidentModal
        isOpen={open}
        onClose={() => setOpen(false)}
      />
    </>
  );
}