export interface Position {
  x: number;
  y: number;
}

export interface Velocity {
  x: number;
  y: number;
}

export interface MovementState {
  position: Position;
  velocity: Velocity;
  isMoving: boolean;
}