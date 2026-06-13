import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Incident = {
  id: string;
  title: string;
  description: string;
  priority: string;
  status: string;
  lat: number;
  lng: number;
};

type Store = {
  incidents: Incident[];
  addIncident: (incident: Incident) => void;
};
export const useIncidentsStore = create<Store>()(
  persist(
    (set) => ({
      incidents: [
        {
          id: "1",
          title: "Concrete crack",
          description: "Wall issue",
          priority: "high",
          status: "open",
          lat: 7.1254,
          lng: -73.1198,
        },
        {
          id: "2",
          title: "Electrical problem",
          description: "Damaged cable",
          priority: "medium",
          status: "closed",
          lat: 7.126,
          lng: -73.118,
        },
        {
          id: "3",
          title: "Water leak",
          description: "Pipe leakage",
          priority: "high",
          status: "open",
          lat: 7.124,
          lng: -73.121,
        },
      ],

      addIncident: (incident) =>
        set((state) => ({
          incidents: [...state.incidents, incident],
        })),
    }),
    {
      name: "spybee-incidents",
    }
  )
);