import React, { useState, useEffect } from "react";

function calculateStat(base, level) {
  return Math.floor(((base * 2 * level) / 100) + 5);
}

function calculateHP(base, level) {
  return Math.floor(((base * 2 * level) / 100) + level + 10);
}


export default function TeamMenu({ onClose, team }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [showDetails, setShowDetails] = useState(false);
  const [selectedAttackIndex, setSelectedAttackIndex] = useState(0);

  const selectedPokemon = team[selectedIndex];

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (showDetails) {
        if (e.key === "Escape") {
          setShowDetails(false);
          return;
        }
        if (e.key === "ArrowUp") {
          setSelectedAttackIndex((prev) =>
            prev === 0 ? selectedPokemon.attack.length - 1 : prev - 1
          );
        }
        if (e.key === "ArrowDown") {
          setSelectedAttackIndex((prev) =>
            prev === selectedPokemon.attack.length - 1 ? 0 : prev + 1
          );
        }
      } else {
        if (e.key === "Escape") {
          onClose();
        }
        if (e.key === "ArrowUp") {
          setSelectedIndex((prev) =>
            prev === 0 ? team.length - 1 : prev - 1
          );
        }
        if (e.key === "ArrowDown") {
          setSelectedIndex((prev) =>
            prev === team.length - 1 ? 0 : prev + 1
          );
        }
        if (e.key === "Enter") {
          setShowDetails(true);
          setSelectedAttackIndex(0);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, showDetails, selectedPokemon, onClose]);

  return (
    <div style={{ fontFamily: "monospace", display: "flex", gap: "24px" }}>
      <div>
        {showDetails ? (
          <div
            style={{
              border: "1px solid black",
              padding: "8px",
              backgroundColor: "white",
              minWidth: "220px",
            }}
          >
            <h3>
              {selectedPokemon.name} (Niv. {selectedPokemon.level}) {selectedPokemon.type_1} {selectedPokemon.type_2}
            </h3>
            <img
              src={selectedPokemon.sprite}
              alt={selectedPokemon.name}
              style={{ imageRendering: "pixelated" }}
            />
            <p>PV: {calculateHP(selectedPokemon.pv, selectedPokemon.level)}</p>
            <p>Attaque: {calculateStat(selectedPokemon.atq, selectedPokemon.level)}</p>
            <p>Défense: {calculateStat(selectedPokemon.def, selectedPokemon.level)}</p>
            <p>Attaque Spéciale: {calculateStat(selectedPokemon.spa, selectedPokemon.level)}</p>
            <p>Défense Spéciale: {calculateStat(selectedPokemon.spdef, selectedPokemon.level)}</p>
            <p>Vitesse: {calculateStat(selectedPokemon.spd, selectedPokemon.level)}</p>
            <p>
              <em>Utilise ↑ ↓ pour voir les attaques — Échap pour revenir</em>
            </p>
          </div>
        ) : (
          team.map((pokemon, index) => (
            <div
              key={pokemon.name}
              style={{
                backgroundColor:
                  index === selectedIndex ? "#ccc" : "transparent",
                padding: "4px",
              }}
            >
              {pokemon.name}
            </div>
          ))
        )}
      </div>
{showDetails && (
 <div
  style={{
    border: "1px solid black",
    padding: "8px",
    backgroundColor: "white",
    width: "300px",
    height: "320px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-start",
    fontFamily: "monospace",
    fontSize: "14px",
    lineHeight: "1.4",
  }}
>
  <h4 style={{ margin: "0 0 4px 0" }}>Attaques</h4>


  {selectedPokemon.attack.map((atk, i) => (
    <div
      key={i}
      style={{
        backgroundColor: selectedAttackIndex === i ? "#ffd" : "transparent",
        fontWeight: selectedAttackIndex === i ? "bold" : "normal",
        padding: "2px 4px",
      }}
    >
      {atk.name.charAt(0).toUpperCase() + atk.name.slice(1).replace(/_/g, " ")}
    </div>
  ))}

  <hr style={{ margin: "8px 0" }} />

  {/* Détails de l'attaque */}
  <div style={{ flexGrow: 1 }}>
    <h5 style={{ margin: "0 0 4px 0" }}>Détails de l'attaque</h5>
    <ul style={{ paddingLeft: "16px", margin: 0 }}>
      <li><strong>Type :</strong> {selectedPokemon.attack[selectedAttackIndex].type}</li>
      <li><strong>Catégorie :</strong> {selectedPokemon.attack[selectedAttackIndex].category}</li>
      <li><strong>Puissance :</strong> {selectedPokemon.attack[selectedAttackIndex].power}</li>
      <li><strong>Précision :</strong> {selectedPokemon.attack[selectedAttackIndex].accuracy}</li>
      <li><strong>Description :</strong> {selectedPokemon.attack[selectedAttackIndex].description}</li>
    </ul>
  </div>
</div> 
      )}
    </div>
  );
}
