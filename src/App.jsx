import { Navigate, Route, Routes } from "react-router-dom";

import RouteProtegee from "./components/RouteProtegee";
import Connexion from "./pages/Connexion";
import Inscription from "./pages/Inscription";
import TableauDeBord from "./pages/TableauDeBord";

export default function App() {
  return (
    <Routes>
      <Route path="/connexion" element={<Connexion />} />
      <Route path="/inscription" element={<Inscription />} />
      <Route element={<RouteProtegee />}>
        <Route path="/tableau-de-bord" element={<TableauDeBord />} />
      </Route>
      <Route path="*" element={<Navigate to="/tableau-de-bord" replace />} />
    </Routes>
  );
}