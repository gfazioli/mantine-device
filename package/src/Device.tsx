import {
  factory,
  type BoxProps,
  type ElementProps,
  type Factory,
  type MantineColor,
  type StyleProp,
  type StylesApiProps,
} from '@mantine/core';
import React from 'react';
import type { DeviceCrown } from './Crown';
import { DeviceBrowser } from './DeviceBrowser';
import { DeviceFrame } from './DeviceFrame';
import { DeviceLaptop } from './DeviceLaptop';
import { DevicePhone } from './DevicePhone';
import { DeviceScreen } from './DeviceScreen';
import { DeviceTablet } from './DeviceTablet';
import { DeviceWatch } from './DeviceWatch';
import { DeviceWindow } from './DeviceWindow';
import type { DeviceControls, DeviceCutout } from './drawings';
import type { DeviceFinish, DeviceType } from './frames';
import type { DeviceOrientation } from './use-turn';
import classes from './Device.module.css';

export type DeviceStylesNames =
  | 'root'
  | 'stage'
  | 'rig'
  | 'glass'
  | 'screen'
  | 'body'
  | 'edge'
  | 'button'
  | 'cutout'
  | 'lens'
  | 'strap'
  | 'crown'
  | 'lid'
  | 'front'
  | 'back'
  | 'deck'
  | 'keyboard'
  | 'trackpad'
  | 'plane'
  | 'shadow'
  | 'pane'
  | 'bar'
  | 'controls'
  | 'address'
  | 'title';

export type DeviceCssVariables = {
  root:
    | '--device-size'
    | '--device-ratio'
    | '--device-color'
    | '--device-strap-color'
    | '--device-transition-duration';
};

/** What every frame has */
export interface DeviceSharedProps {
  /** Width of the whole frame, numbers are converted to rem. It is never wider than its container. By default `300` for a phone, `420` for a tablet, `640` for a laptop, `200` for a watch, `720` for a browser and `560` for a window. Of a phone or a tablet it is the width when upright */
  size?: StyleProp<number | string>;

  /** Material of the frame: `graphite`, `silver`, `sand`, or a key of `theme.colors` or any valid CSS color, `'graphite'` by default. A browser and a window have none by default, and their bar follows the color scheme */
  color?: DeviceFinish | MantineColor;

  /** The frame leans towards the mouse or the pen, `false` by default. A number is the largest angle in degrees, up to `20`; `true` is `10`. It never moves with reduced motion */
  tilt?: boolean | number;

  /** Shadow under the frame, `true` by default */
  withShadow?: boolean;

  /** What is on the screen. A `Device.Screen` lays it out at a fixed width and scales it to the glass, anything else fills the glass as it is */
  children?: React.ReactNode;
}

export interface DeviceTurnProps {
  /** How the device is held, `'portrait'` by default. A change turns the device, and its screen is laid out again at the other size */
  orientation?: DeviceOrientation;

  /** Duration of the turn in ms, `600` by default */
  transitionDuration?: number;
}

export interface DevicePhoneOwnProps {
  /** What the camera takes from the screen, `'island'` by default */
  cutout?: DeviceCutout;
}

export interface DeviceLaptopOwnProps {
  /** The lid is open, `true` by default. What is on a shut screen cannot be reached, and stays mounted */
  open?: boolean;

  /** What the camera takes from the screen, `'none'` by default */
  cutout?: 'notch' | 'none';

  /** Duration of the lid in ms, `1000` by default. It shuts in four fifths of it */
  transitionDuration?: number;
}

export interface DeviceWatchOwnProps {
  /** The strap, `true` by default */
  withStrap?: boolean;

  /** Key of `theme.colors` or any valid CSS color of the strap, dark by default */
  strapColor?: MantineColor;

  /** The crown, `true` by default. With an object it is a slider that turns with the pointer and the keys */
  crown?: boolean | DeviceCrown;
}

export interface DeviceBarProps {
  /** Side of the three dots, `'start'` by default */
  controls?: DeviceControls;

  /** Width / height of the screen, `1.6` by default */
  ratio?: StyleProp<number>;
}

export interface DeviceBrowserOwnProps extends DeviceBarProps {
  /** Text of the address field. It is a drawing, hidden from assistive technology */
  url?: string;
}

export interface DeviceWindowOwnProps extends DeviceBarProps {
  /** Title in the bar. It is a drawing, hidden from assistive technology */
  title?: React.ReactNode;
}

export interface DeviceBaseProps
  extends
    DeviceSharedProps,
    DeviceTurnProps,
    DevicePhoneOwnProps,
    Omit<DeviceLaptopOwnProps, 'cutout' | 'transitionDuration'>,
    DeviceWatchOwnProps,
    DeviceBrowserOwnProps,
    DeviceWindowOwnProps {
  /** Which frame it is, `'phone'` by default. It takes the props of every frame, and each frame ignores those it has no use for */
  type?: DeviceType;

  /** Duration in ms of the turn of a phone or a tablet, `600` by default, and of the lid of a laptop, `1000` by default */
  transitionDuration?: number;
}

export interface DeviceProps
  extends
    BoxProps,
    DeviceBaseProps,
    StylesApiProps<DeviceFactory>,
    ElementProps<'div', keyof DeviceBaseProps> {}

export type DeviceFactory = Factory<{
  props: DeviceProps;
  ref: HTMLDivElement;
  stylesNames: DeviceStylesNames;
  vars: DeviceCssVariables;
  staticComponents: {
    Phone: typeof DevicePhone;
    Tablet: typeof DeviceTablet;
    Laptop: typeof DeviceLaptop;
    Watch: typeof DeviceWatch;
    Browser: typeof DeviceBrowser;
    Window: typeof DeviceWindow;
    Screen: typeof DeviceScreen;
  };
}>;

export const Device = factory<DeviceFactory>((props) => <DeviceFrame {...props} />);

Device.classes = classes;
Device.displayName = 'Device';
Device.Phone = DevicePhone;
Device.Tablet = DeviceTablet;
Device.Laptop = DeviceLaptop;
Device.Watch = DeviceWatch;
Device.Browser = DeviceBrowser;
Device.Window = DeviceWindow;
Device.Screen = DeviceScreen;
