import axios from "axios";

const URL_API =
  import.meta.env.VITE_API_URL ||
  `${window.location.protocol}//${window.location.hostname}:8000`;

const CLE_ACCESS = "elab_access";
const CLE_REFRESH = "elab_refresh";

export function lireJetons() {
  return {
    access: localStorage.getItem(CLE_ACCESS),
    refresh: localStorage.getItem(CLE_REFRESH),
  };
}

export function enregistrerJetons(access, refresh) {
  localStorage.setItem(CLE_ACCESS, access);
  if (refresh) {
    localStorage.setItem(CLE_REFRESH, refresh);
  }
}

export function effacerJetons() {
  localStorage.removeItem(CLE_ACCESS);
  localStorage.removeItem(CLE_REFRESH);
}

export function messageErreur(erreur) {
  const donnees = erreur.response?.data;
  if (!donnees) {
    return "Impossible de joindre le serveur. Vérifiez votre connexion.";
  }
  if (typeof donnees === "string") {
    return "Une erreur est survenue. Réessayez plus tard.";
  }
  if (donnees.detail) {
    return donnees.detail;
  }
  const premier = Object.values(donnees)[0];
  return Array.isArray(premier) ? premier[0] : String(premier);
}

const api = axios.create({ baseURL: URL_API });

api.interceptors.request.use((config) => {
  const { access } = lireJetons();
  if (access) {
    config.headers.Authorization = `Bearer ${access}`;
  }
  return config;
});

let rafraichissementEnCours = null;

api.interceptors.response.use(
  (reponse) => reponse,
  async (erreur) => {
    const requete = erreur.config;
    const { refresh } = lireJetons();
    const url = requete?.url ?? "";
    const estRoutePublique =
      url.includes("/api/auth/connexion/") || url.includes("/api/auth/rafraichir/");

    if (erreur.response?.status === 401 && refresh && !requete._rejouee && !estRoutePublique) {
      requete._rejouee = true;
      try {
        rafraichissementEnCours ??= axios
          .post(`${URL_API}/api/auth/rafraichir/`, { refresh })
          .finally(() => {
            rafraichissementEnCours = null;
          });
        const { data } = await rafraichissementEnCours;
        enregistrerJetons(data.access, data.refresh);
        requete.headers.Authorization = `Bearer ${data.access}`;
        return api(requete);
      } catch {
        effacerJetons();
        window.dispatchEvent(new Event("elab:session-expiree"));
      }
    }
    return Promise.reject(erreur);
  },
);

export default api;