import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "../stores/useAuth";

function ProtectedRoute() {
  const user = useAuth((state) => state.user);
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
}

export default ProtectedRoute;