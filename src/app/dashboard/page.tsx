"use client";

import "@/styles/dashboard.scss";
import { useIncidentsStore } from "@/store/incidentsStore";
import Sidebar from "@/components/layout/Sidebar";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

export default function DashboardPage() {
    const incidents = useIncidentsStore(
  (state) => state.incidents
);
  const total = incidents.length;

  const open = incidents.filter(
    (incident: any) => incident.status === "open"
  ).length;

  const closed = incidents.filter(
    (incident: any) => incident.status === "closed"
  ).length;

  const highPriority = incidents.filter(
    (incident: any) => incident.priority === "high"
  ).length;

  const cards = [
    {
      title: "Total Incidents",
      value: total,
    },
    {
      title: "Open",
      value: open,
    },
    {
      title: "Closed",
      value: closed,
    },
    {
      title: "High Priority",
      value: highPriority,
    },
  ];

  const statusData = [
    {
      name: "Open",
      value: open,
    },
    {
      name: "Closed",
      value: closed,
    },
  ];
  const priorityData = [
  {
    name: "High",
    value: incidents.filter(
      (incident) => incident.priority === "high"
    ).length,
  },
  {
    name: "Medium",
    value: incidents.filter(
      (incident) => incident.priority === "medium"
    ).length,
  },
  {
    name: "Low",
    value: incidents.filter(
      (incident) => incident.priority === "low"
    ).length,
  },
];

const PRIORITY_COLORS = [
  "#ef4444",
  "#f4b400",
  "#22c55e",
];

  const COLORS = ["#f4b400", "#0f172a"];

  return (
    <main
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "#f8fafc",
      }}
    >
      <Sidebar />

      <section className="dashboard-content">
        <div
          style={{
            marginBottom: "32px",
          }}
        >
          <h1
            style={{
              fontSize: "clamp(28px, 5vw, 36px)",
              fontWeight: 700,
              color: "#111827",
            }}
          >
            Project Incidents Overview
          </h1>

          <p
            style={{
              color: "#6b7280",
              marginTop: "8px",
              fontSize: "16px",
            }}
          >
            Track, monitor and resolve construction incidents efficiently.
          </p>
        </div>

        {/* KPI CARDS */}

        <div className="dashboard-cards">
          {cards.map((card) => (
            <div
              key={card.title}
              style={{
                background: "#fff",
                padding: "24px",
                borderRadius: "20px",
                border: "1px solid #e5e7eb",
                boxShadow: "0 10px 30px rgba(15,23,42,.05)",
              }}
            >
              <p
                style={{
                  color: "#6b7280",
                  fontSize: "14px",
                }}
              >
                {card.title}
              </p>

              <h2
                style={{
                  marginTop: "12px",
                  fontSize: "42px",
                  fontWeight: 700,
                  color: "#111827",
                }}
              >
                {card.value}
              </h2>
            </div>
          ))}
        </div>

        {/* CHARTS */}

        <div className="dashboard-charts">
          <div
            style={{
              background: "#fff",
              borderRadius: "20px",
              padding: "24px",
              border: "1px solid #e5e7eb",
              boxShadow: "0 10px 30px rgba(15,23,42,.05)",
              height: "420px",
            }}
          >
            <h2
              style={{
                marginBottom: "20px",
                color: "#111827",
              }}
            >
              Incidents by Status
            </h2>

            <ResponsiveContainer width="100%" height="90%">
              <PieChart>
                <Pie
  data={statusData}
  dataKey="value"
  nameKey="name"
  cx="50%"
  cy="50%"
  outerRadius={80}
>
                  {statusData.map((_, index) => (
                    <Cell
                      key={index}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div
  style={{
    background: "#fff",
    borderRadius: "20px",
    padding: "24px",
    border: "1px solid #e5e7eb",
    boxShadow: "0 10px 30px rgba(15,23,42,.05)",
    height: "420px",
  }}
>
  <h2
    style={{
      marginBottom: "20px",
      color: "#111827",
    }}
  >
    Incidents by Priority
  </h2>

  <ResponsiveContainer width="100%" height="90%">
    <PieChart>
      <Pie
  data={priorityData}
  dataKey="value"
  nameKey="name"
  cx="50%"
  cy="50%"
  outerRadius={80}
  label
>
        {priorityData.map((_, index) => (
          <Cell
            key={index}
            fill={
              PRIORITY_COLORS[
                index % PRIORITY_COLORS.length
              ]
            }
          />
        ))}
      </Pie>
    </PieChart>
  </ResponsiveContainer>
</div>
        </div>

        {/* TABLE */}

        <div
          style={{
            marginTop: "32px",
            background: "#fff",
            borderRadius: "20px",
            border: "1px solid #e5e7eb",
            padding: "24px",
            boxShadow: "0 10px 30px rgba(15,23,42,.05)",
          }}
        >
          <h2
            style={{
              marginBottom: "20px",
              color: "#111827",
              fontSize: "24px",
              fontWeight: 600,
            }}
          >
            Recent Incidents
          </h2>

          <div
  style={{
    overflowX: "auto",
  }}
>
  <table
    style={{
      width: "100%",
      borderCollapse: "collapse",
      minWidth: "600px",
    }}
  >
            <thead>
              <tr>
                <th style={thStyle}>ID</th>
                <th style={thStyle}>Title</th>
                <th style={thStyle}>Status</th>
                <th style={thStyle}>Priority</th>
              </tr>
            </thead>

            <tbody>
              {incidents.slice(0, 10).map((incident: any) => (
                <tr key={incident.id}>
                  <td style={tdStyle}>{incident.sequenceId}</td>
                  <td style={tdStyle}>{incident.title}</td>
                  <td style={tdStyle}>{incident.status}</td>
                  <td style={tdStyle}>
  <span
    style={{
      padding: "6px 12px",
      borderRadius: "999px",
      fontSize: "12px",
      fontWeight: 600,
      background:
        incident.priority === "high"
          ? "#fee2e2"
          : incident.priority === "medium"
          ? "#fef3c7"
          : "#dcfce7",
      color:
        incident.priority === "high"
          ? "#dc2626"
          : incident.priority === "medium"
          ? "#d97706"
          : "#16a34a",
    }}
  >
    {incident.priority}
  </span>
</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div> {/* ← cierre del div overflowX */}
        </div> {/* ← cierre del div TABLE */}
      </section> {/* ← cierre del section dashboard-content */}
    </main>
  );
}

const thStyle: React.CSSProperties = {
  textAlign: "left",
  padding: "14px",
  borderBottom: "1px solid #e5e7eb",
  color: "#6b7280",
  fontSize: "14px",
  fontWeight: 600,
};

const tdStyle: React.CSSProperties = {
  padding: "14px",
  borderBottom: "1px solid #f1f5f9",
  color: "#111827",
};