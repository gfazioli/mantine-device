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
  DeviceTurnProps,
} from './Device';
import { DeviceFrame } from './DeviceFrame';
import classes from './Device.module.css';

export interface DeviceTabletProps
  extends
    BoxProps,
    DeviceSharedProps,
    DeviceTurnProps,
    StylesApiProps<DeviceFactory>,
    ElementProps<'div', 'color'> {}

export type DeviceTabletFactory = Factory<{
  props: DeviceTabletProps;
  ref: HTMLDivElement;
  stylesNames: DeviceStylesNames;
  vars: DeviceCssVariables;
}>;

export const DeviceTablet = factory<DeviceTabletFactory>((_props) => {
  const props = useProps('DeviceTablet', null, _props);
  return <DeviceFrame {...props} part="DeviceTablet" type="tablet" />;
});

DeviceTablet.classes = classes;
DeviceTablet.displayName = 'DeviceTablet';
