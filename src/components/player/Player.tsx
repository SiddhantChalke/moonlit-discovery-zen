import React from "react";
import "./Player.css";
import type { Position } from "../../types/game";

interface PlayerProps {
  position: Position;
  isMoving: boolean;
}

const Player: React.FC<PlayerProps> = ({ position, isMoving }) => {
  return (
    <div
      className="player"
      style={{
        transform: `translate3d(${position.x}px, ${
          position.y + 250
        }px, 0) translate(-50%, -50%)`,
      }}
    >
      <div
        className={`player-sprite ${isMoving ? "walking" : "idle"}`}
        style={{
          backgroundImage: "url(/assets/chars/player/playersprite.png)",
        }}
      />
      <div className="flashlight-beam"></div>
    </div>
  );
};

export default Player;
