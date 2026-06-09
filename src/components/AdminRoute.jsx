import { Navigate } from "react-router-dom";
import {
  getToken,
  isAdmin,
  isAuthenticated
} from "../services/auth";

function AdminRoute({ children }) {
  const token = getToken();
  const authenticated = isAuthenticated();
  const admin = isAdmin();

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (!authenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!admin) {
    return <Navigate to="/access-denied" replace />;
  }

  return children;
}

export default AdminRoute;