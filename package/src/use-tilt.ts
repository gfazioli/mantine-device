import { useIsomorphicEffect } from '@mantine/hooks';
import { useEffect, useState } from 'react';
import { isMotionReduced } from './motion';

const FREQUENCY = Math.sqrt(110);
const DAMPING = 0.8;
const DAMPED = FREQUENCY * Math.sqrt(1 - DAMPING * DAMPING);

/** A spring solved in closed form: the same path at 60 and at 120 frames a second. */
class Spring {
  x = 0;
  v = 0;
  to = 0;

  step(dt: number) {
    const d = this.x - this.to;
    const e = Math.exp(-DAMPING * FREQUENCY * dt);
    const c = Math.cos(DAMPED * dt);
    const s = Math.sin(DAMPED * dt);
    const pull = this.v + DAMPING * FREQUENCY * d;
    this.x = this.to + e * (d * c + (pull / DAMPED) * s);
    this.v =
      e * (this.v * c - ((DAMPING * FREQUENCY * this.v + FREQUENCY * FREQUENCY * d) / DAMPED) * s);
  }

  get still() {
    return Math.abs(this.x - this.to) < 0.01 && Math.abs(this.v) < 0.05;
  }
}

const clamp = (value: number) => Math.min(1, Math.max(-1, value));

class Tilt {
  max = 0;
  private x = new Spring();
  private y = new Spring();
  private frame = 0;
  private last = 0;

  attach(root: HTMLElement, rig: HTMLElement) {
    const paint = () => {
      rig.style.setProperty('--device-tilt-x', `${this.x.x.toFixed(3)}deg`);
      rig.style.setProperty('--device-tilt-y', `${this.y.x.toFixed(3)}deg`);
    };

    const rest = () => {
      this.frame = 0;
      this.x = new Spring();
      this.y = new Spring();
      root.removeAttribute('data-tilting');
      rig.style.removeProperty('--device-tilt-x');
      rig.style.removeProperty('--device-tilt-y');
    };

    const tick = (now: number) => {
      const dt = this.last ? Math.min((now - this.last) / 1000, 0.05) : 1 / 60;
      this.last = now;
      this.x.step(dt);
      this.y.step(dt);
      const still = this.x.still && this.y.still;
      if (still && !this.x.to && !this.y.to) {
        rest();
        return;
      }
      paint();
      this.frame = still ? 0 : requestAnimationFrame(tick);
    };

    const aim = (x: number, y: number) => {
      this.x.to = -y * this.max * 0.6;
      this.y.to = x * this.max;
      if (!this.frame) {
        this.last = 0;
        this.frame = requestAnimationFrame(tick);
      }
    };

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch' || isMotionReduced()) {
        return;
      }
      const rect = root.getBoundingClientRect();
      root.setAttribute('data-tilting', '');
      aim(
        clamp(((event.clientX - rect.left) / rect.width) * 2 - 1),
        clamp(((event.clientY - rect.top) / rect.height) * 2 - 1)
      );
    };

    const handleLeave = () => {
      if (root.hasAttribute('data-tilting')) {
        aim(0, 0);
      }
    };

    root.addEventListener('pointermove', handleMove);
    root.addEventListener('pointerleave', handleLeave);
    return () => {
      root.removeEventListener('pointermove', handleMove);
      root.removeEventListener('pointerleave', handleLeave);
      cancelAnimationFrame(this.frame);
      rest();
    };
  }
}

/** The frame leans towards the pointer, up to `max` degrees. At rest nothing runs. */
export function useTilt(
  root: React.RefObject<HTMLElement | null>,
  rig: React.RefObject<HTMLElement | null>,
  max: number
) {
  const [tilt] = useState(() => new Tilt());
  const enabled = max > 0;

  useIsomorphicEffect(() => {
    tilt.max = max;
  }, [tilt, max]);

  useEffect(
    () => (enabled ? tilt.attach(root.current!, rig.current!) : undefined),
    [tilt, enabled, root, rig]
  );
}
