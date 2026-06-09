import { useNavigate } from "react-router-dom";

function AccessDenied() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "70vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}
    >
      <div
        style={{
          textAlign: "center",
          maxWidth: "500px"
        }}
      >
        <h1
          style={{
            fontSize: "3rem",
            color: "#ef4444",
            margin: "0 0 15px"
          }}
        >
          403
        </h1>

        <h2
          style={{
            fontSize: "1.5rem",
            color: "#1f2937",
            margin: "0 0 10px"
          }}
        >
          Access Denied
        </h2>

        <p
          style={{
            color: "#6b7280",
            fontSize: "1rem",
            lineHeight: 1.6,
            margin: "0 0 30px"
          }}
        >
          You are not authorized to access this page. Only administrators can view this section.
        </p>

        <button
          onClick={() => navigate("/")}
          style={{
            padding: "12px 30px",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontSize: "1rem",
            fontWeight: "bold",
            cursor: "pointer"
          }}
        >
          Go to Home
        </button>
      </div>
    </div>
  );
}

export default AccessDenied;
