import type { GetStylesApi } from '@mantine/core';
import React from 'react';
import type { DeviceFactory } from './Device';

type GetStyles = GetStylesApi<DeviceFactory>;

export type DeviceCutout = 'island' | 'notch' | 'hole' | 'none';

export type DeviceControls = 'start' | 'end' | 'none';

interface CutoutProps {
  cutout: Exclude<DeviceCutout, 'none'>;
  getStyles: GetStyles;
}

export function Cutout({ cutout, getStyles }: CutoutProps) {
  return (
    <span {...getStyles('cutout')} data-cutout={cutout} aria-hidden>
      <span {...getStyles('lens')} />
    </span>
  );
}

/** Buttons of each slab: the side, where they begin and how long they are, in units */
const BUTTONS = {
  phone: [
    ['right', 268, 128],
    ['left', 196, 42],
    ['left', 268, 78],
    ['left', 364, 78],
  ],
  tablet: [
    ['top', 70, 92],
    ['right', 130, 78],
    ['right', 222, 78],
  ],
  watch: [['right', 150, 62]],
} as const;

interface SlabProps {
  type: keyof typeof BUTTONS;
  getStyles: GetStyles;

  /** The glass, and what stands beside it */
  children: React.ReactNode;
}

/** Phone, tablet and watch case */
export function Slab({ type, getStyles, children }: SlabProps) {
  return (
    <div {...getStyles('body')}>
      <i {...getStyles('edge')} aria-hidden />
      <i {...getStyles('edge')} aria-hidden />
      <i {...getStyles('edge')} aria-hidden />
      {BUTTONS[type].map(([side, at, long]) => (
        <span
          key={`${side}${at}`}
          {...getStyles('button', { style: { '--_at': at, '--_long': long } })}
          data-side={side}
          aria-hidden
        />
      ))}
      {type === 'tablet' && <span {...getStyles('lens')} aria-hidden />}
      {children}
    </div>
  );
}

export function Strap({ getStyles }: { getStyles: GetStyles }) {
  return (
    <>
      <span {...getStyles('strap')} data-side="top" aria-hidden />
      <span {...getStyles('strap')} data-side="bottom" aria-hidden />
    </>
  );
}

interface LaptopProps {
  withLens: boolean;
  withShadow: boolean;
  getStyles: GetStyles;

  /** The glass */
  children: React.ReactNode;
}

export function Laptop({ withLens, withShadow, getStyles, children }: LaptopProps) {
  return (
    <>
      <div {...getStyles('deck')} aria-hidden>
        {withShadow && <span {...getStyles('shadow')} />}
        <span {...getStyles('plane')} data-side="left" />
        <span {...getStyles('plane')} data-side="right" />
        <span {...getStyles('plane')} data-corner="left" />
        <span {...getStyles('plane')} data-corner="right" />
        <span {...getStyles('plane')} data-side="front" />
        <span {...getStyles('keyboard')} />
        <span {...getStyles('trackpad')} />
      </div>
      <div {...getStyles('lid')}>
        <div {...getStyles('back')} aria-hidden />
        <span {...getStyles('plane')} aria-hidden />
        <span {...getStyles('plane')} data-corner="left" aria-hidden />
        <span {...getStyles('plane')} data-corner="right" aria-hidden />
        <div {...getStyles('front')}>
          {withLens && <span {...getStyles('lens')} aria-hidden />}
          {children}
        </div>
      </div>
    </>
  );
}

interface PaneProps {
  controls: DeviceControls;
  url?: string;
  title?: React.ReactNode;
  getStyles: GetStyles;

  /** The glass */
  children: React.ReactNode;
}

/** Browser and window */
export function Pane({ controls, url, title, getStyles, children }: PaneProps) {
  return (
    <div {...getStyles('pane')}>
      <div {...getStyles('bar')} aria-hidden>
        {controls !== 'none' && <span {...getStyles('controls')} data-side={controls} />}
        {url !== undefined && <span {...getStyles('address')}>{url}</span>}
        {title != null && <span {...getStyles('title')}>{title}</span>}
      </div>
      {children}
    </div>
  );
}
