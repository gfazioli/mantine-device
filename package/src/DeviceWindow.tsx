import {
  factory,
  useProps,
  type BoxProps,
  type ElementProps,
  type Factory,
  type StylesApiProps,
} from '@mantine/core';
import React from 'react';
import type {
  DeviceCssVariables,
  DeviceFactory,
  DeviceSharedProps,
  DeviceStylesNames,
  DeviceWindowOwnProps,
} from './Device';
import { DeviceFrame } from './DeviceFrame';
import classes from './Device.module.css';

export interface DeviceWindowProps
  extends
    BoxProps,
    DeviceSharedProps,
    DeviceWindowOwnProps,
    StylesApiProps<DeviceFactory>,
    ElementProps<'div', 'color' | 'title'> {}

export type DeviceWindowFactory = Factory<{
  props: DeviceWindowProps;
  ref: HTMLDivElement;
  stylesNames: DeviceStylesNames;
  vars: DeviceCssVariables;
}>;

export const DeviceWindow = factory<DeviceWindowFactory>((_props) => {
  const props = useProps('DeviceWindow', null, _props);
  return <DeviceFrame {...props} part="DeviceWindow" type="window" />;
});

DeviceWindow.classes = classes;
DeviceWindow.displayName = 'DeviceWindow';
