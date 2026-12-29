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
  DevicePhoneOwnProps,
  DeviceSharedProps,
  DeviceStylesNames,
  DeviceTurnProps,
} from './Device';
import { DeviceFrame } from './DeviceFrame';
import classes from './Device.module.css';

export interface DevicePhoneProps
  extends
    BoxProps,
    DeviceSharedProps,
    DeviceTurnProps,
    DevicePhoneOwnProps,
    StylesApiProps<DeviceFactory>,
    ElementProps<'div', 'color'> {}

export type DevicePhoneFactory = Factory<{
  props: DevicePhoneProps;
  ref: HTMLDivElement;
  stylesNames: DeviceStylesNames;
  vars: DeviceCssVariables;
}>;

export const DevicePhone = factory<DevicePhoneFactory>((_props) => {
  const props = useProps('DevicePhone', null, _props);
  return <DeviceFrame {...props} part="DevicePhone" type="phone" />;
});

DevicePhone.classes = classes;
DevicePhone.displayName = 'DevicePhone';
