import React, { useState, useEffect } from "react";
import Map from "./components/Map";
import InGameMenu from "./components/InGameMenu";
import TeamMenu from "./components/TeamMenu";

function App() {
  const [playerPosition, setPlayerPosition] = useState({ x: 0, y: 0 });
  const [menuOpen, setMenuOpen] = useState(false); // can be: false | "player" | "redInteraction"
  const [redDialog, setRedDialog] = useState(null);
  const [viewingRedTeam, setViewingRedTeam] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key.toLowerCase() === "i") {
        setMenuOpen((prev) => (prev ? false : "player"));
      }

      if (!menuOpen && !viewingRedTeam) {
        setPlayerPosition((pos) => {
          const newPos = { ...pos };
          if (e.key === "ArrowUp") newPos.y -= 1;
          if (e.key === "ArrowDown") newPos.y += 1;
          if (e.key === "ArrowLeft") newPos.x -= 1;
          if (e.key === "ArrowRight") newPos.x += 1;
          return newPos;
        });
      }

      if (
        e.key === "e" &&
        !menuOpen &&
        !viewingRedTeam &&
        playerPosition.x === 5 &&
        playerPosition.y === 4
      ) {
        setRedDialog("...");
      }

      if (e.key === "Enter" && redDialog) {
        setRedDialog(null);
        setMenuOpen("redInteraction");
      }

      if (e.key === "Escape" && viewingRedTeam) {
        setViewingRedTeam(false);
        setMenuOpen("redInteraction");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen, playerPosition, redDialog, viewingRedTeam]);

  const handleRedInteraction = (choice) => {
    if (choice === "Voir l'équipe") {
      setViewingRedTeam(true);
    } else if (choice === "Combattre") {
      alert("Le combat commence ! (à implémenter)");
    } else {
      setMenuOpen(false);
    }
  };

  return (
    <div>
      <Map playerPosition={playerPosition} />

      {redDialog && (
        <div
          style={{
            position: "absolute",
            bottom: "10px",
            left: "5%",
            backgroundColor: "white",
            padding: "8px",
            border: "1px solid black",
            fontFamily: "monospace",
          }}
        >
          Red : {redDialog}
          <p>
            <em>(Appuie sur Entrée)</em>
          </p>
        </div>
      )}

      {menuOpen === "player" && (
        <InGameMenu onClose={() => setMenuOpen(false)} />
      )}

      {menuOpen === "redInteraction" && (
        <InGameMenu
          context="red"
          onClose={() => setMenuOpen(false)}
          onRedChoice={handleRedInteraction}
        />
      )}

      {viewingRedTeam && (
        <TeamMenu
          onClose={() => {
            setViewingRedTeam(false);
            setMenuOpen("redInteraction");
          }}
          team="red"
        />
      )}
    </div>
  );
}

export default App;
