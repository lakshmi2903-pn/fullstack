import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = () => {
  // Check if the JWT token is in the browser's storage
  const token = localStorage.getItem("access_token");

  // If token exists, show the page (Outlet). If not, send them to /login
  return token ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
