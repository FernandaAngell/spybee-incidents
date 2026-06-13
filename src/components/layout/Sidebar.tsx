import "@/styles/sidebar.scss";
import Link from "next/link";
import {
  House,
  LayoutDashboard,
  MapPinned,
  Settings,
} from "lucide-react";

export default function Sidebar() {
  return (
    <aside
      className="sidebar"
      style={{
        minHeight: "100%",
        background: "#0f172a",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "24px 0",
        gap: "24px",
      }}
    >
      <div
        style={{
          width: "40px",
          height: "40px",
          borderRadius: "16px",
          background: "#f4b400",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#111",
          fontWeight: "bold",
        }}
      >
        S
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          marginTop: "20px",
        }}
      >
        <Link href="/">
          <div
            style={{
              width: "52px",
              height: "52px",
              borderRadius: "14px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#94a3b8",
              cursor: "pointer",
            }}
          >
            <MapPinned size={20} />
          </div>
        </Link>

        <Link href="/dashboard">
          <div
            style={{
              width: "52px",
              height: "52px",
              borderRadius: "14px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#94a3b8",
              cursor: "pointer",
            }}
          >
            <LayoutDashboard size={20} />
          </div>
        </Link>

        <div
          style={{
            width: "52px",
            height: "52px",
            borderRadius: "14px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#94a3b8",
          }}
        >
          <House size={20} />
        </div>

        <div
          style={{
            width: "52px",
            height: "52px",
            borderRadius: "14px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#94a3b8",
          }}
        >
          <Settings size={20} />
        </div>
      </div>
    </aside>
  );
}