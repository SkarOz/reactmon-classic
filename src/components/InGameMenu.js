import React, { useState, useEffect } from "react";
import TeamMenu from "./TeamMenu";
import {
  typhlosion,
  donphan,
  togekiss,
  gyarados,
  dragonite,
  suicune,
  pikachu,
  snorlax,
  espeon,
  charizard,
  blastoise,
  venusaur,
} from "../data/pokemonData";

const MENU_OPTIONS = ["Sac", "Équipe", "Quitter"];
const RED_DIALOGUE_OPTIONS = ["Voir son équipe", "Combattre", "Annuler"];

const playerTeam = [typhlosion, donphan, togekiss, gyarados, dragonite, suicune];
const redTeam = [pikachu, snorlax, espeon, charizard, blastoise, venusaur];

export default function InGameMenu({ onClose, context = "player" }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [submenu, setSubmenu] = useState(null);

  useEffect(() => {
    if (context === "red") {
      setSubmenu("red-dialogue");
    }
  }, [context]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (submenu === "team" || submenu === "red-team") return;

      if (submenu === "red-dialogue") {
        if (e.key === "ArrowUp") {
          setSelectedIndex((prev) =>
            prev === 0 ? RED_DIALOGUE_OPTIONS.length - 1 : prev - 1
          );
        }
        if (e.key === "ArrowDown") {
          setSelectedIndex((prev) =>
            prev === RED_DIALOGUE_OPTIONS.length - 1 ? 0 : prev + 1
          );
        }
        if (e.key === "Enter") {
          const option = RED_DIALOGUE_OPTIONS[selectedIndex];
          if (option === "Voir son équipe") {
            setSubmenu("red-team");
          } else if (option === "Combattre") {
            alert("Fonctionnalité non implémentée.");
          } else if (option === "Annuler") {
            onClose();
          }
        }
        if (e.key === "Escape") {
          onClose();
        }
        return;
      }

      if (!submenu) {
        if (e.key === "ArrowUp") {
          setSelectedIndex((prev) =>
            prev === 0 ? MENU_OPTIONS.length - 1 : prev - 1
          );
        }
        if (e.key === "ArrowDown") {
          setSelectedIndex((prev) =>
            prev === MENU_OPTIONS.length - 1 ? 0 : prev + 1
          );
        }
        if (e.key === "Enter") {
          const option = MENU_OPTIONS[selectedIndex];
          if (option === "Quitter") {
            onClose();
          } else if (option === "Équipe") {
            setSubmenu("team");
          } else if (option === "Sac") {
            alert("Le sac est vide.");
          }
        }
        if (e.key === "Escape") {
          onClose();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, submenu, onClose]);

  return (
    <div
      style={{
        position: "absolute",
        top: "20px",
        left: "5%",
        padding: "12px",
        backgroundColor: "#ffffffee",
        border: "2px solid black",
        fontFamily: "monospace",
        display: "flex",
        gap: "24px",
      }}
    >
      {/* Menu Équipe du joueur */}
      {submenu === "team" && (
        <TeamMenu team={playerTeam} onClose={() => setSubmenu(null)} />
      )}

      {/* Menu Équipe de Red */}
      {submenu === "red-team" && (
        <TeamMenu team={redTeam} onClose={() => setSubmenu("red-dialogue")} />
      )}

      {/* Menu de dialogue avec Red */}
      {submenu === "red-dialogue" && (
        <div>
          <div style={{ marginBottom: "8px" }}>Red: …</div>
          {RED_DIALOGUE_OPTIONS.map((option, index) => (
            <div
              key={option}
              style={{
                backgroundColor: index === selectedIndex ? "#ccc" : "transparent",
                padding: "4px",
              }}
            >
              {option}
            </div>
          ))}
          <p style={{ marginTop: "12px" }}>
            <em>↑ ↓ pour naviguer — Entrée pour valider — Échap pour quitter</em>
          </p>
        </div>
      )}

      {/* Menu principal (joueur) */}
      {!submenu && (
        <div>
          {MENU_OPTIONS.map((option, index) => (
            <div
              key={option}
              style={{
                backgroundColor: index === selectedIndex ? "#ccc" : "transparent",
                padding: "4px",
              }}
            >
              {option}
            </div>
          ))}
          <p style={{ marginTop: "12px" }}>
            <em>↑ ↓ pour naviguer — Entrée pour valider — Échap pour quitter</em>
          </p>
        </div>
      )}
    </div>
  );
}
