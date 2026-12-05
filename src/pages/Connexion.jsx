import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { FlaskConical, LogIn } from "lucide-react";

import Champ from "../components/Champ";
import { useAuth } from "../contexts/AuthContext";
import { messageErreur } from "../services/api";

export default function Connexion() {
  const { utilisateur, connexion } = useAuth();
  const emplacement = useLocation();
  const [email, setEmail] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [erreur, setErreur] = useState("");
  const [envoi, setEnvoi] = useState(false);

  if (utilisateur) {
    const destination = emplacement.state?.depuis?.pathname ?? "/tableau-de-bord";
    return <Navigate to={destination} replace />;
  }

  async function soumettre(evenement) {
    evenement.preventDefault();
    setErreur("");
    setEnvoi(true);
    try {
      await connexion(email, motDePasse);
    } catch (e) {
      setErreur(messageErreur(e));
    } finally {
      setEnvoi(false);
    }
  }

  return (
    <div className="page-auth">
      <aside className="auth-marque">
        <div className="auth-marque-logo">
          <FlaskConical size={40} aria-hidden="true" />
          <h1>E-Lab</h1>
        </div>
        <p>
          Le laboratoire de chimie virtuel : chaque élève manipule, expérimente et
          apprend, sans attendre son tour.
        </p>
      </aside>

      <main className="auth-formulaire">
        <form onSubmit={soumettre}>
          <div>
            <h2>Connexion</h2>
            <p className="texte-doux">Accède à ton espace E-Lab.</p>
          </div>

          {erreur && (
            <div className="message-erreur" role="alert">
              {erreur}
            </div>
          )}

          <Champ
            label="Adresse e-mail"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            required
          />
          <Champ
            label="Mot de passe"
            type="password"
            value={motDePasse}
            onChange={(e) => setMotDePasse(e.target.value)}
            autoComplete="current-password"
            required
          />

          <button className="bouton" type="submit" disabled={envoi}>
            <LogIn size={18} aria-hidden="true" />
            {envoi ? "Connexion..." : "Se connecter"}
          </button>

          <p className="auth-pied">
            Pas encore de compte ? <Link to="/inscription">Créer un compte</Link>
          </p>
        </form>
      </main>
    </div>
  );
}