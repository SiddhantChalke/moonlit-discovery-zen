import React from "react";
import usePlayerMovement from "../../hooks/usePlayerMovement";
import "./GameCanvas.css";
import ParallaxBg from "../parallaxBg/ParallaxBg";
import Player from "../player/Player";

const GameCanvas: React.FC = () => {
  const movement = usePlayerMovement();

  return (
    <div className="game-canvas">
      <ParallaxBg playerPosition={movement.position} />
      <Player position={movement.position} isMoving={movement.isMoving} />

      {/* Debug Info */}
      <div className="debug-info">
        <div>
          Position: ({Math.round(movement.position.x)},{" "}
          {Math.round(movement.position.y)})
        </div>
        <div>
          Velocity: ({movement.velocity.x.toFixed(2)},{" "}
          {movement.velocity.y.toFixed(2)})
        </div>
        <div>Moving: {movement.isMoving ? "Yes" : "No"}</div>
        <div className="controls-hint">Use WASD or Arrow Keys to move</div>
      </div>
    </div>
  );
};

export default GameCanvas;
