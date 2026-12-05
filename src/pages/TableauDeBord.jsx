import {
  Beaker,
  ClipboardList,
  FlaskConical,
  GraduationCap,
  Library,
  LogOut,
  School,
  ShieldCheck,
  Users,
} from "lucide-react";

import Badge from "../components/Badge";
import Carte from "../components/Carte";
import { useAuth } from "../contexts/AuthContext";

const ESPACES = {
  eleve: {
    titre: "Espace élève",
    icone: GraduationCap,
    texte: "Réalise des expériences, rejoins un TP avec son code et suis tes notes.",
    cartes: [
      {
        titre: "Expériences",
        icone: Beaker,
        texte: "Le catalogue d'expériences à réaliser dans le laboratoire virtuel.",
      },
      {
        titre: "Mes TP",
        icone: ClipboardList,
        texte: "Rejoins un TP avec le code donné par ton professeur.",
      },
      {
        titre: "Mes notes",
        icone: GraduationCap,
        texte: "Consulte tes notes et les commentaires de ton professeur.",
      },
    ],
  },
  professeur: {
    titre: "Espace professeur",
    icone: School,
    texte: "Crée des TP, suis le travail de tes élèves et note leurs comptes rendus.",
    cartes: [
      {
        titre: "Mes classes",
        icone: Users,
        texte: "Gère tes classes et la liste de tes élèves.",
      },
      {
        titre: "Mes TP",
        icone: ClipboardList,
        texte: "Crée un TP et partage son code d'accès avec ta classe.",
      },
      {
        titre: "Comptes rendus",
        icone: Beaker,
        texte: "Lis les résumés, note et commente le travail des élèves.",
      },
    ],
  },
  admin: {
    titre: "Espace administrateur",
    icone: ShieldCheck,
    texte: "Gère les comptes, les établissements et le catalogue d'expériences.",
    cartes: [
      {
        titre: "Comptes",
        icone: Users,
        texte: "Valide les professeurs et gère les utilisateurs.",
      },
      {
        titre: "Établissements",
        icone: School,
        texte: "Gère les établissements et leurs classes.",
      },
      {
        titre: "Catalogue",
        icone: Library,
        texte: "Gère les expériences et la bibliothèque de réactifs.",
      },
    ],
  },
};

const LIBELLES_ROLE = {
  eleve: "Élève",
  professeur: "Professeur",
  admin: "Administrateur",
};

export default function TableauDeBord() {
  const { utilisateur, deconnexion } = useAuth();
  const espace = ESPACES[utilisateur.role];
  const IconeEspace = espace.icone;
  const nomComplet = `${utilisateur.first_name} ${utilisateur.last_name}`.trim();

  return (
    <>
      <header className="entete">
        <div className="entete-contenu">
          <div className="marque">
            <span className="marque-icone">
              <FlaskConical size={22} aria-hidden="true" />
            </span>
            E-Lab
          </div>
          <div className="utilisateur-bloc">
            <span className="nom">{nomComplet || utilisateur.email}</span>
            <Badge type="info">{LIBELLES_ROLE[utilisateur.role]}</Badge>
            <button className="bouton bouton-secondaire" type="button" onClick={deconnexion}>
              <LogOut size={18} aria-hidden="true" />
              Déconnexion
            </button>
          </div>
        </div>
      </header>

      <main className="conteneur">
        <section className="bandeau-accueil">
          <IconeEspace size={32} aria-hidden="true" />
          <h1>{espace.titre}</h1>
          <p>{espace.texte}</p>
        </section>

        <div className="grille">
          {espace.cartes.map((carte) => (
            <Carte key={carte.titre} titre={carte.titre} icone={carte.icone}>
              <p>{carte.texte}</p>
              <Badge type="attente">Bientôt disponible</Badge>
            </Carte>
          ))}
        </div>
      </main>
    </>
  );
}