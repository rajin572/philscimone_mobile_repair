import { Navigate } from "react-router-dom";
import useUserData from "../hooks/useUserData";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

function ProtectedRoute({ children }: ProtectedRouteProps) {
  const user = useUserData();
  const pathname = window.location.pathname;

  if (!user || (user.role !== "admin" && user.role !== "superAdmin")) {
    return <Navigate to="/sign-in" replace />;
  }
  if (pathname === "/admin/manage-admin" && user?.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

export default ProtectedRoute;
