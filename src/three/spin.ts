/** Shared drag state: the wrapper element feeds pointer moves, the scene reads them each frame. */
export interface SpinState {
  angle: number;
  velocity: number;
  dragging: boolean;
  px: number; // pointer, -1..1
  py: number;
  scroll: number; // 0..1 progress of the host section
}

export const newSpin = (): SpinState => ({ angle: 0, velocity: 0, dragging: false, px: 0, py: 0, scroll: 0 });

export function stepSpin(s: SpinState, dt: number, idle: number) {
  if (!s.dragging) {
    s.velocity += (idle - s.velocity) * Math.min(1, dt * 1.6);
    s.angle += s.velocity * dt;
  }
}
