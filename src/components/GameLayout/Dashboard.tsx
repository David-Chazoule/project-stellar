import React from "react";

import type { GameState, View } from "@/types/gameState";
import type { Character } from "@/types/character";
import { START_DATE, addDays, formatDate } from "@/utils/gameDate";
import { locations } from "@/data/locations";

type Props = {
  view: View;
  crew: Character[];
  setView: React.Dispatch<React.SetStateAction<View>>;
  gameState: GameState;
};

function Dashboard({ view, setView, crew, gameState }: Props) {
  const handleCrew = () => {
    if (view === "crew") {
      setView(null);
    } else {
      setView("crew");
    }
  };

  const handleMissionSelection = () => {
    if (view === "missions") {
      setView(null);
    } else {
      setView("missions");
    }
  };

  const currentDate = formatDate(addDays(START_DATE, gameState.elapsedDays));

  const currentLocation = locations[gameState.currentLocationId];

  return (
    <div className="dashboard-container">
      <div className="dashboard-screen">
        <div className="dashboard-header">
          <p className="dashboard-kicker">SYSTÈME DE BORD // STELLAR</p>
        </div>

        <div className="dashboard-content">
          <div className="dashboard-grid">
            <div className="dashboard-card">
              <p className="dashboard-label">CRÉDITS</p>
              <p className="dashboard-value">{gameState.credits}</p>
            </div>

            <div className="dashboard-card">
              <p className="dashboard-label">COHÉSION</p>
              <p className="dashboard-value">{gameState.cohesion} %</p>
            </div>

            <div className="dashboard-card">
              <p className="dashboard-label">RÉPUTATION</p>
              <p className="dashboard-value">{gameState.reputation}</p>
            </div>

            <div className="dashboard-card">
              <p className="dashboard-label">DATE</p>
              <p className="dashboard-value">{currentDate}</p>
              <p className="dashboard-days">
                JOURS ÉCOULÉS : {gameState.elapsedDays}
              </p>
            </div>

            <div className="dashboard-card">
              <p className="dashboard-label">ÉQUIPAGE</p>
              <button className="dashboard-crew" onClick={handleCrew}>
                <strong className="dashboard-value">{crew.length}/8</strong>
              </button>
            </div>

            <div className="dashboard-card">
              <p className="dashboard-label">LOCALISATION</p>
              <p className="dashboard-value">{currentLocation.name}</p>
            </div>
          </div>

          <div className="crew-debug">
            <p className="crew-debug-title">ÉTAT DE L'ÉQUIPAGE</p>

            {crew.map((member) => (
              <div className="crew-debug-row" key={member.id}>
                <span className="crew-debug-name">{member.name}</span>
                <span>❤️ {member.states.moral}</span>
                <span>⚡ {member.states.forme}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
