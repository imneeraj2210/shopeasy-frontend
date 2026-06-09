function DashboardCard({ title, value, icon, accent }) {
  return (
    <div
      style={{
        padding: "24px",
        borderRadius: "18px",
        background: "#111827",
        color: "white",
        minWidth: "220px",
        boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
        display: "flex",
        justifyContent: "space-between",
        gap: "20px",
        alignItems: "center"
      }}
    >
      <div>
        <p
          style={{
            margin: 0,
            fontSize: "14px",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#9ca3af"
          }}
        >
          {title}
        </p>
        <h2
          style={{
            margin: "12px 0 0",
            fontSize: "2rem",
            fontWeight: "700"
          }}
        >
          {value}
        </h2>
      </div>

      <div
        style={{
          width: "60px",
          height: "60px",
          borderRadius: "18px",
          display: "grid",
          placeItems: "center",
          background: accent || "#1d4ed8"
        }}
      >
        <span style={{ fontSize: "24px" }}>
          {icon}
        </span>
      </div>
    </div>
  );
}

export default DashboardCard;
