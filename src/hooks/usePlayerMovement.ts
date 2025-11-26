import { useState, useEffect, useCallback, useRef } from 'react';
import type { MovementState } from '../types/game';

const usePlayerMovement = () => {
  const [movement, setMovement] = useState<MovementState>({
    position: { x: 0, y: 0 },
    velocity: { x: 0, y: 0 },
    isMoving: false
  });

  const keys = useRef(new Set<string>());

  // Movement constants
  const ACCELERATION = 0.2;
  const DECELERATION = 0.15;
  const MAX_SPEED = 3;
  const BOUNDARY = 200; // How far player can move from center

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (['w', 'a', 's', 'd', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
      keys.current.add(e.key.toLowerCase());
    }
  }, []);

  const handleKeyUp = useCallback((e: KeyboardEvent) => {
    keys.current.delete(e.key.toLowerCase());
  }, []);

  const updateMovement = useCallback(() => {
    setMovement(prev => {
      let newVelocity = { ...prev.velocity };
      let isMoving = false;

      // Apply acceleration based on keys pressed
      if (keys.current.has('w') || keys.current.has('arrowup')) {
        newVelocity.y = Math.max(newVelocity.y - ACCELERATION, -MAX_SPEED);
        isMoving = true;
      }
      if (keys.current.has('s') || keys.current.has('arrowdown')) {
        newVelocity.y = Math.min(newVelocity.y + ACCELERATION, MAX_SPEED);
        isMoving = true;
      }
      if (keys.current.has('a') || keys.current.has('arrowleft')) {
        newVelocity.x = Math.max(newVelocity.x - ACCELERATION, -MAX_SPEED);
        isMoving = true;
      }
      if (keys.current.has('d') || keys.current.has('arrowright')) {
        newVelocity.x = Math.min(newVelocity.x + ACCELERATION, MAX_SPEED);
        isMoving = true;
      }

      // Apply deceleration when no keys pressed
      if (!isMoving) {
        newVelocity.x *= (1 - DECELERATION);
        newVelocity.y *= (1 - DECELERATION);
        
        // Stop completely when very slow
        if (Math.abs(newVelocity.x) < 0.1) newVelocity.x = 0;
        if (Math.abs(newVelocity.y) < 0.1) newVelocity.y = 0;
      }

      // Calculate new position
      let newX = prev.position.x + newVelocity.x;
      let newY = prev.position.y + newVelocity.y;

      // Apply boundaries
      newX = Math.max(Math.min(newX, BOUNDARY), -BOUNDARY);
      newY = Math.max(Math.min(newY, BOUNDARY), -BOUNDARY);

      return {
        position: { x: newX, y: newY },
        velocity: newVelocity,
        isMoving
      };
    });
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    const gameLoop = setInterval(updateMovement, 16); // ~60fps

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      clearInterval(gameLoop);
    };
  }, [handleKeyDown, handleKeyUp, updateMovement]);

  return movement;
};

export default usePlayerMovement;