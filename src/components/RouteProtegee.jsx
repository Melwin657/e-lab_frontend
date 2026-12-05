import { Navigate, Outlet, useLocation } from "react-router-dom";

import { useAuth } from "../contexts/AuthContext";

export default function RouteProtegee({ roles }) {
  const { utilisateur, chargement } = useAuth();
  const emplacement = useLocation();

  if (chargement) {
    return <p className="chargement">Chargement...</p>;
  }
  if (!utilisateur) {
    return <Navigate to="/connexion" state={{ depuis: emplacement }} replace />;
  }
  if (roles && !roles.includes(utilisateur.role)) {
    return <Navigate to="/tableau-de-bord" replace />;
  }
  return <Outlet />;
}