import type { GetStylesApi } from '@mantine/core';
import { clamp } from '@mantine/hooks';
import React, { useRef } from 'react';
import type { DeviceFactory } from './Device';

/** Pixels of a drag for one step */
const STEP_DISTANCE = 6;

export interface DeviceCrown {
  /** Current value */
  value: number;

  /** Called with the new value when the crown turns */
  onChange: (value: number) => void;

  /** Name of the slider for assistive technology */
  label: string;

  /** `0` by default */
  min?: number;

  /** `100` by default */
  max?: number;

  /** `1` by default */
  step?: number;

  /** What a screen reader says in place of the number */
  valueText?: (value: number) => string;
}

/** The nearest step or an end, without the tail of a sum of decimals. */
function snap(value: number, min: number, max: number, step: number) {
  if (value <= min || value >= max) {
    return value <= min ? min : max;
  }
  const decimals = Math.max(...[step, min, max].map((n) => `${n}`.split('.')[1]?.length ?? 0));
  const stepped = min + Math.round((value - min) / step) * step;
  return Number(clamp(stepped, min, max).toFixed(decimals));
}

/** Or WebKit would select the text a drag goes over. React has no `onSelectStart`. */
function preventSelection(node: HTMLElement) {
  const prevent = (event: Event) => event.preventDefault();
  node.addEventListener('selectstart', prevent);
  return () => node.removeEventListener('selectstart', prevent);
}

interface CrownProps {
  crown: true | DeviceCrown;
  getStyles: GetStylesApi<DeviceFactory>;
}

export function Crown({ crown, getStyles }: CrownProps) {
  return crown === true ? (
    <span {...getStyles('crown')} aria-hidden />
  ) : (
    <CrownSlider {...crown} getStyles={getStyles} />
  );
}

function CrownSlider({
  value,
  onChange,
  label,
  min = 0,
  max = 100,
  step = 1,
  valueText,
  getStyles,
}: DeviceCrown & Pick<CrownProps, 'getStyles'>) {
  const drag = useRef<{ y: number; value: number } | null>(null);

  const change = (next: number) => {
    const snapped = snap(next, min, max, step);
    if (snapped !== value) {
      onChange(snapped);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    const targets: Record<string, number> = {
      ArrowUp: value + step,
      ArrowRight: value + step,
      ArrowDown: value - step,
      ArrowLeft: value - step,
      PageUp: value + step * 4,
      PageDown: value - step * 4,
      Home: min,
      End: max,
    };
    const target = targets[event.key];
    if (target === undefined || event.altKey || event.ctrlKey || event.metaKey) {
      return;
    }
    event.preventDefault();
    change(target);
  };

  const handlePointerDown = (event: React.PointerEvent) => {
    if (event.button === 0) {
      event.currentTarget.setPointerCapture(event.pointerId);
      drag.current = { y: event.clientY, value };
    }
  };

  const handlePointerMove = (event: React.PointerEvent) => {
    if (drag.current) {
      const steps = Math.round((drag.current.y - event.clientY) / STEP_DISTANCE);
      change(drag.current.value + steps * step);
    }
  };

  const release = () => {
    drag.current = null;
  };

  // The ridges go by with the value: two of them for each step.
  const ridges = -((value - min) / step) * 8;

  return (
    <span
      ref={preventSelection}
      {...getStyles('crown', {
        focusable: true,
        style: { '--device-crown-offset': `calc(${ridges} * var(--device-unit))` },
      })}
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-orientation="vertical"
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
      aria-valuetext={valueText?.(value)}
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={release}
      onPointerCancel={release}
      onLostPointerCapture={release}
    />
  );
}
