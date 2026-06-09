import { jwtDecode } from "jwt-decode";

export const getToken = () => {
  return localStorage.getItem("token");
};

export const isAuthenticated = () => {
  const token = getToken();
  if (!token) return false;

  try {
    const decoded = jwtDecode(token);
    const now = Date.now() / 1000;
    return decoded.exp > now;
  } catch (error) {
    console.error("Token validation error:", error);
    return false;
  }
};

export const decodeToken = () => {
  const token = getToken();
  if (!token) return null;

  try {
    const decoded = jwtDecode(token);
    console.log("✅ Decoded Token:", decoded);
    return decoded;
  } catch (error) {
    console.error("❌ Invalid token:", error);
    return null;
  }
};

export const getUserRole = () => {
  const decoded = decodeToken();
  if (!decoded) {
    console.log("❌ No decoded token found");
    return null;
  }

  const roleClaimPaths = [
    () => decoded.role,
    () => decoded.roles,
    () => decoded["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"],
    () => decoded["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/role"],
  ];

  for (const getRole of roleClaimPaths) {
    const role = getRole();
    if (role) {
      console.log("✅ Found Role:", role);
      return role;
    }
  }

  console.log("❌ No role claim found in token");
  return null;
};

export const isAdmin = () => {
  const role = getUserRole();
  
  if (!role) {
    console.log("❌ isAdmin = false (no role)");
    return false;
  }

  let isAdminUser = false;

  if (Array.isArray(role)) {
    isAdminUser = role.some(
      (item) =>
        item?.toString().toLowerCase() === "admin"
    );
  } else {
    isAdminUser = role.toString().toLowerCase() === "admin";
  }

  console.log(`✅ isAdmin = ${isAdminUser}`);
  return isAdminUser;
};

export const clearAuth = () => {
  localStorage.removeItem("token");
  console.log("✅ Auth cleared");
};
