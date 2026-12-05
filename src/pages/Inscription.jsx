import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FlaskConical, GraduationCap, School, UserPlus } from "lucide-react";

import Champ from "../components/Champ";
import { useAuth } from "../contexts/AuthContext";
import api, { messageErreur } from "../services/api";

const FORMULAIRE_VIDE = {
  first_name: "",
  last_name: "",
  email: "",
  password: "",
  matricule: "",
  etablissement: "",
};

export default function Inscription() {
  const { inscription } = useAuth();
  const [role, setRole] = useState("eleve");
  const [formulaire, setFormulaire] = useState(FORMULAIRE_VIDE);
  const [etablissements, setEtablissements] = useState([]);
  const [erreur, setErreur] = useState("");
  const [envoi, setEnvoi] = useState(false);
  const [termine, setTermine] = useState(false);

  useEffect(() => {
    api
      .get("/api/auth/etablissements/")
      .then(({ data }) => setEtablissements(data))
      .catch(() => {});
  }, []);

  function modifier(evenement) {
    const { name, value } = evenement.target;
    setFormulaire((precedent) => ({ ...precedent, [name]: value }));
  }

  async function soumettre(evenement) {
    evenement.preventDefault();
    setErreur("");
    setEnvoi(true);
    try {
      await inscription({
        ...formulaire,
        role,
        etablissement: formulaire.etablissement || null,
      });
      setTermine(true);
    } catch (e) {
      setErreur(messageErreur(e));
    } finally {
      setEnvoi(false);
    }
  }

  const marque = (
    <aside className="auth-marque">
      <div className="auth-marque-logo">
        <FlaskConical size={40} aria-hidden="true" />
        <h1>E-Lab</h1>
      </div>
      <p>Crée ton compte pour rejoindre le laboratoire de chimie virtuel.</p>
    </aside>
  );

  if (termine) {
    return (
      <div className="page-auth">
        {marque}
        <main className="auth-formulaire">
          <div className="auth-bloc">
            <h2>Compte créé</h2>
            <div className="message-succes">
              {role === "professeur"
                ? "Ton compte professeur doit être validé par l'administrateur avant ta première connexion."
                : "Ton compte est prêt. Tu peux maintenant te connecter."}
            </div>
            <Link className="bouton" to="/connexion">
              Aller à la connexion
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="page-auth">
      {marque}
      <main className="auth-formulaire">
        <form onSubmit={soumettre}>
          <div>
            <h2>Inscription</h2>
            <p className="texte-doux">Choisis ton profil puis remplis le formulaire.</p>
          </div>

          <div className="choix-role">
            <button
              type="button"
              aria-pressed={role === "eleve"}
              onClick={() => setRole("eleve")}
            >
              <GraduationCap size={24} aria-hidden="true" />
              Élève ou étudiant
            </button>
            <button
              type="button"
              aria-pressed={role === "professeur"}
              onClick={() => setRole("professeur")}
            >
              <School size={24} aria-hidden="true" />
              Professeur
            </button>
          </div>

          {erreur && (
            <div className="message-erreur" role="alert">
              {erreur}
            </div>
          )}

          <div className="ligne-deux">
            <Champ
              label="Prénom"
              name="first_name"
              value={formulaire.first_name}
              onChange={modifier}
              autoComplete="given-name"
              required
            />
            <Champ
              label="Nom"
              name="last_name"
              value={formulaire.last_name}
              onChange={modifier}
              autoComplete="family-name"
              required
            />
          </div>

          <Champ
            label="Adresse e-mail"
            name="email"
            type="email"
            value={formulaire.email}
            onChange={modifier}
            autoComplete="email"
            required
          />
          <Champ
            label="Mot de passe (8 caractères minimum)"
            name="password"
            type="password"
            value={formulaire.password}
            onChange={modifier}
            autoComplete="new-password"
            minLength={8}
            required
          />

          {role === "eleve" && (
            <Champ
              label="Matricule (facultatif)"
              name="matricule"
              value={formulaire.matricule}
              onChange={modifier}
            />
          )}

          <div className="champ">
            <label htmlFor="etablissement">Établissement (facultatif)</label>
            <select
              id="etablissement"
              name="etablissement"
              value={formulaire.etablissement}
              onChange={modifier}
            >
              <option value="">Aucun</option>
              {etablissements.map((etablissement) => (
                <option key={etablissement.id} value={etablissement.id}>
                  {etablissement.nom}
                </option>
              ))}
            </select>
          </div>

          <button className="bouton" type="submit" disabled={envoi}>
            <UserPlus size={18} aria-hidden="true" />
            {envoi ? "Création..." : "Créer mon compte"}
          </button>

          <p className="auth-pied">
            Déjà un compte ? <Link to="/connexion">Se connecter</Link>
          </p>
        </form>
      </main>
    </div>
  );
}