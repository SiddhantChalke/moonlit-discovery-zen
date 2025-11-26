import React from "react";
import "./ParallaxBg.css";
import type { Position } from "../../types/game";
import nightsky from "../../assets/bgs/nightsky.png";
import grass from "../../assets/bgs/grass.png";

interface ParallaxBgProps {
  playerPosition: Position;
}

const ParallaxBg: React.FC<ParallaxBgProps> = ({ playerPosition }) => {
  // Calculate parallax offsets (simplified for now)
  const bgOffset = {
    x: playerPosition.x * 0.1,
    y: playerPosition.y * 0.1,
  };

  const midOffset = {
    x: playerPosition.x * 0.3,
    y: playerPosition.y * 0.3,
  };

  const fgOffset = {
    x: playerPosition.x * 0.6,
    y: playerPosition.y * 0.6,
  };

  return (
    <div className="parallax-container">
      {/* Background Layer - Sky */}
      <div
        className="parallax-layer bg-layer"
        style={{
          backgroundImage: `url(${nightsky})`,
          transform: `translate3d(${bgOffset.x}px, ${bgOffset.y}px, 0)`,
        }}
      >
        <div className="stars"></div>
      </div>

      {/* Midground Layer - Distant Hills */}
      {/* <div 
        className="parallax-layer mid-layer"
        style={{
          transform: `translate3d(${midOffset.x}px, ${midOffset.y}px, 0)`
        }}
      >
        <div className="distant-hills">hills</div>
      </div> */}

      {/* Foreground Layer - Close Trees */}
      <div
        className="parallax-layer foreground-layer"
        style={{
          // backgroundImage: `url(${grass})`,
          transform: `translate3d(${fgOffset.x}px, ${fgOffset.y}px, 0)`,
        }}
      >
        <div className="close-trees">trees</div>
      </div>
    </div>
  );
};

export default ParallaxBg;
