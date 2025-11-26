import type { Position } from "../types/game";

const useParallax = (playerPosition: Position) => {
  // Parallax ratios for different layers (0 = stationary, 1 = moves with player)
  const layers = {
    background: 0.1,   // Stars, distant sky
    midground: 0.3,    // Distant hills, mountains  
    foreground: 0.6,   // Close trees, bushes
    player: 1.0        // Player moves at full speed
  };

  const calculateOffset = (ratio: number) => ({
    x: playerPosition.x * ratio,
    y: playerPosition.y * ratio
  });

  return {
    background: calculateOffset(layers.background),
    midground: calculateOffset(layers.midground),
    foreground: calculateOffset(layers.foreground),
    player: calculateOffset(layers.player)
  };
};

export default useParallax;