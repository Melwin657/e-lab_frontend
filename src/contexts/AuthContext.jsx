/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from "react";

import api, { effacerJetons, enregistrerJetons, lireJetons } from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [utilisateur, setUtilisateur] = useState(null);
  const [chargement, setChargement] = useState(() => Boolean(lireJetons().access));

  useEffect(() => {
    if (!lireJetons().access) {
      return undefined;
    }
    let actif = true;
    api
      .get("/api/auth/profil/")
      .then(({ data }) => {
        if (actif) setUtilisateur(data);
      })
      .catch(() => effacerJetons())
      .finally(() => {
        if (actif) setChargement(false);
      });
    return () => {
      actif = false;
    };
  }, []);

  useEffect(() => {
    const surExpiration = () => setUtilisateur(null);
    window.addEventListener("elab:session-expiree", surExpiration);
    return () => window.removeEventListener("elab:session-expiree", surExpiration);
  }, []);

  async function connexion(email, motDePasse) {
    const { data } = await api.post("/api/auth/connexion/", {
      email,
      password: motDePasse,
    });
    enregistrerJetons(data.access, data.refresh);
    setUtilisateur(data.utilisateur);
    return data.utilisateur;
  }

  async function inscription(donnees) {
    await api.post("/api/auth/inscription/", donnees);
  }

  function deconnexion() {
    effacerJetons();
    setUtilisateur(null);
  }

  const valeur = { utilisateur, chargement, connexion, inscription, deconnexion };

  return <AuthContext.Provider value={valeur}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const contexte = useContext(AuthContext);
  if (!contexte) {
    throw new Error("useAuth doit être utilisé à l'intérieur d'un AuthProvider");
  }
  return contexte;
}