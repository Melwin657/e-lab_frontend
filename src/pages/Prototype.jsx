import { useEffect, useRef, useState } from "react";
import { Droplets, FlaskConical, Gauge, RotateCcw, Waves } from "lucide-react";

import Badge from "../components/Badge";
import Carte from "../components/Carte";
import Eprouvette from "../components/Eprouvette";
import "../styles/prototype.css";

const CAPACITE_ML = 100;
const SEL_MAX_G = 40;
const SOLUBILITE_NACL = 0.36;

function formater(valeur) {
  return valeur.toFixed(1).replace(".", ",");
}

function useImagesParSeconde() {
  const [fps, setFps] = useState(0);

  useEffect(() => {
    let images = 0;
    let debut = performance.now();
    let identifiant;

    const boucle = (maintenant) => {
      images += 1;
      if (maintenant - debut >= 1000) {
        setFps(Math.round((images * 1000) / (maintenant - debut)));
        images = 0;
        debut = maintenant;
      }
      identifiant = requestAnimationFrame(boucle);
    };

    identifiant = requestAnimationFrame(boucle);
    return () => cancelAnimationFrame(identifiant);
  }, []);

  return fps;
}

export default function Prototype() {
  const [eau, setEau] = useState(0);
  const [sel, setSel] = useState(0);
  const [melange, setMelange] = useState(false);
  const [agitation, setAgitation] = useState(false);
  const minuterie = useRef(null);
  const fps = useImagesParSeconde();

  useEffect(() => () => clearTimeout(minuterie.current), []);

  const dissousMax = SOLUBILITE_NACL * eau;
  const dissous = melange ? Math.min(sel, dissousMax) : 0;
  const nonDissous = sel - dissous;
  const saturee = melange && sel > dissousMax;

  function ajouterEau() {
    setEau((valeur) => Math.min(CAPACITE_ML, valeur + 20));
    setMelange(false);
  }

  function ajouterSel() {
    setSel((valeur) => Math.min(SEL_MAX_G, valeur + 5));
    setMelange(false);
  }

  function melanger() {
    if (agitation || eau === 0 || sel === 0) return;
    setAgitation(true);
    setMelange(true);
    minuterie.current = setTimeout(() => setAgitation(false), 2500);
  }

  function vider() {
    clearTimeout(minuterie.current);
    setEau(0);
    setSel(0);
    setMelange(false);
    setAgitation(false);
  }

  let etat = <Badge type="info">Mélange non effectué</Badge>;
  if (melange && saturee) {
    etat = <Badge type="attente">Solution saturée : du sel reste non dissous</Badge>;
  } else if (melange) {
    etat = <Badge type="succes">Solution non saturée : tout le sel est dissous</Badge>;
  }

  return (
    <main className="proto">
      <header className="proto-entete">
        <h1>Prototype : éprouvette animée</h1>
        <Badge type={fps >= 30 ? "succes" : "attente"}>
          <Gauge size={14} aria-hidden="true" /> {fps} images/s
        </Badge>
      </header>

      <div className="proto-scene">
        <div className="paillasse">
          <Eprouvette
            niveau={eau / CAPACITE_ML}
            sediment={Math.min(1, nonDissous / SEL_MAX_G)}
            agitation={agitation}
          />
        </div>

        <div className="proto-colonne">
          <Carte titre="Commandes" icone={FlaskConical}>
            <div className="proto-boutons">
              <button className="bouton" type="button" onClick={ajouterEau} disabled={eau >= CAPACITE_ML}>
                <Droplets size={18} aria-hidden="true" />
                + 20 mL d&apos;eau
              </button>
              <button className="bouton" type="button" onClick={ajouterSel} disabled={sel >= SEL_MAX_G}>
                <FlaskConical size={18} aria-hidden="true" />
                + 5 g de NaCl
              </button>
              <button className="bouton" type="button" onClick={melanger} disabled={agitation || eau === 0 || sel === 0}>
                <Waves size={18} aria-hidden="true" />
                Mélanger
              </button>
              <button className="bouton bouton-secondaire" type="button" onClick={vider}>
                <RotateCcw size={18} aria-hidden="true" />
                Vider
              </button>
            </div>
          </Carte>

          <Carte titre="Mesures">
            <ul className="proto-mesures">
              <li>Eau : {eau} mL</li>
              <li>NaCl ajouté : {formater(sel)} g</li>
              <li>Dissous : {formater(dissous)} g</li>
              <li>Non dissous : {formater(nonDissous)} g</li>
              <li>{etat}</li>
            </ul>
          </Carte>

          <Carte titre="Test de performance" icone={Gauge}>
            <p>
              Un compteur d&apos;images par seconde est affiché en haut. Note sa valeur au repos,
              puis pendant que l&apos;éprouvette est en train de mélanger. L&apos;objectif est de
              rester à 30 images par seconde ou plus.
            </p>
          </Carte>
        </div>
      </div>
    </main>
  );
}