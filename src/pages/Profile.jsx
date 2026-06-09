import { useEffect, useState } from "react";
import api from "../services/api";

function Profile() {
  const [profile, setProfile] = useState(null);
  const [fullName, setFullName] = useState("");
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });
  const [loading, setLoading] = useState(true);
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const response = await api.get("/Auth/profile");
      setProfile(response.data);
      setFullName(response.data.fullName || "");
      setError("");
    } catch (err) {
      console.error("Profile load error:", err);
      setError("Unable to load profile.");
    } finally {
      setLoading(false);
    }
  };

  const showSuccess = (message) => {
    setSuccessMessage(message);
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  const isStrongPassword = (password) =>
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/.test(password);

  const handleProfileSubmit = async (e) => {
    e.preventDefault();

    try {
      setSavingProfile(true);
      setError("");
      const response = await api.put("/Auth/profile", { fullName });

      if (response.data.token) {
        localStorage.setItem("token", response.data.token);
        window.dispatchEvent(new Event("storage"));
      }

      setProfile(response.data);
      showSuccess("Profile updated successfully.");
    } catch (err) {
      console.error("Profile update error:", err);
      setError("Unable to update profile.");
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();

    if (!isStrongPassword(passwordData.newPassword)) {
      setError("New password must be at least 8 characters and include uppercase, lowercase, number, and special character.");
      return;
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setSavingPassword(true);
      setError("");
      await api.put("/Auth/change-password", passwordData);
      setPasswordData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
      });
      showSuccess("Password changed successfully.");
    } catch (err) {
      console.error("Password change error:", err);
      setError(err.response?.data || "Unable to change password.");
    } finally {
      setSavingPassword(false);
    }
  };

  if (loading) {
    return (
      <div style={{ padding: "40px" }}>
        Loading profile...
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "80vh",
        padding: "30px",
        background: "#f8fafc"
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto"
        }}
      >
        <p
          style={{
            margin: 0,
            color: "#2563eb",
            fontWeight: "700",
            textTransform: "uppercase",
            letterSpacing: "0.14em"
          }}
        >
          Account
        </p>
        <h1
          style={{
            margin: "12px 0 24px",
            fontSize: "2.8rem",
            color: "#111827"
          }}
        >
          My Profile
        </h1>

        {successMessage && <div style={successStyle}>{successMessage}</div>}
        {error && <div style={errorStyle}>{error}</div>}

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "20px"
          }}
        >
          <form onSubmit={handleProfileSubmit} style={panelStyle}>
            <h2 style={panelTitleStyle}>Profile Details</h2>
            <label style={labelStyle}>
              Full Name
              <input
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                style={inputStyle}
              />
            </label>
            <label style={labelStyle}>
              Email
              <input value={profile?.email || ""} disabled style={inputStyle} />
            </label>
            
            <button type="submit" disabled={savingProfile} style={primaryButtonStyle}>
              {savingProfile ? "Saving..." : "Update Profile"}
            </button>
          </form>

          <form onSubmit={handlePasswordSubmit} style={panelStyle}>
            <h2 style={panelTitleStyle}>Change Password</h2>
            <label style={labelStyle}>
              Current Password
              <input
                type="password"
                value={passwordData.currentPassword}
                onChange={(e) =>
                  setPasswordData({ ...passwordData, currentPassword: e.target.value })
                }
                required
                style={inputStyle}
              />
            </label>
            <label style={labelStyle}>
              New Password
              <input
                type="password"
                value={passwordData.newPassword}
                onChange={(e) =>
                  setPasswordData({ ...passwordData, newPassword: e.target.value })
                }
                required
                style={inputStyle}
              />
            </label>
            <label style={labelStyle}>
              Confirm Password
              <input
                type="password"
                value={passwordData.confirmPassword}
                onChange={(e) =>
                  setPasswordData({ ...passwordData, confirmPassword: e.target.value })
                }
                required
                style={inputStyle}
              />
            </label>
            <button type="submit" disabled={savingPassword} style={primaryButtonStyle}>
              {savingPassword ? "Changing..." : "Change Password"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

const panelStyle = {
  background: "white",
  borderRadius: "12px",
  padding: "24px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
};

const panelTitleStyle = {
  margin: "0 0 18px",
  color: "#111827"
};

const labelStyle = {
  display: "grid",
  gap: "6px",
  color: "#374151",
  fontWeight: "600",
  marginBottom: "14px"
};

const inputStyle = {
  border: "1px solid #d1d5db",
  borderRadius: "8px",
  padding: "12px",
  fontSize: "15px",
  color: "#111827",
  background: "white"
};

const primaryButtonStyle = {
  background: "#2563eb",
  color: "white",
  border: "none",
  padding: "12px 20px",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "700"
};

const successStyle = {
  background: "#dcfce7",
  color: "#166534",
  padding: "12px 16px",
  borderRadius: "8px",
  marginBottom: "20px",
  border: "1px solid #86efac"
};

const errorStyle = {
  background: "#fee2e2",
  color: "#991b1b",
  padding: "12px 16px",
  borderRadius: "8px",
  marginBottom: "20px",
  border: "1px solid #fca5a5"
};

export default Profile;
