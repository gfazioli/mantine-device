import { useIsomorphicEffect } from '@mantine/hooks';
import { useRef } from 'react';
import { isMotionReduced } from './motion';

export type DeviceOrientation = 'portrait' | 'landscape';

/** The slab turns in CSS. What is left is the box: its height moves only while the device turns, and
 *  the device turns about its own centre wherever the page puts the new box. */
export function useTurn(
  root: React.RefObject<HTMLElement | null>,
  stage: React.RefObject<HTMLElement | null>,
  orientation: DeviceOrientation | undefined,
  duration: number
) {
  const previous = useRef(orientation);
  const slide = useRef<Animation>(undefined);
  const timer = useRef<number>(undefined);

  useIsomorphicEffect(() => {
    const from = previous.current;
    previous.current = orientation;
    if (from === orientation || !from || !orientation || !duration || isMotionReduced()) {
      return;
    }

    const box = root.current!;
    const centre = () => {
      const rect = stage.current!.getBoundingClientRect();
      return rect.left + rect.width / 2;
    };

    box.setAttribute('data-orientation', from);
    const before = centre();
    slide.current?.cancel();
    box.setAttribute('data-turning', '');
    box.setAttribute('data-orientation', orientation);
    const shift = before - centre();
    if (Math.abs(shift) > 0.5) {
      slide.current = stage.current!.animate?.(
        [{ transform: `translateX(${shift}px)` }, { transform: 'none' }],
        // The curve of `--_turn-ease` in the style sheet: the two move together.
        { duration, easing: 'cubic-bezier(0.3, 0, 0.1, 1)' }
      );
    }

    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => box.removeAttribute('data-turning'), duration + 50);
  }, [orientation, duration, root, stage]);
}
