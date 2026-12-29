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
  DeviceLaptopOwnProps,
  DeviceSharedProps,
  DeviceStylesNames,
} from './Device';
import { DeviceFrame } from './DeviceFrame';
import classes from './Device.module.css';

export interface DeviceLaptopProps
  extends
    BoxProps,
    DeviceSharedProps,
    DeviceLaptopOwnProps,
    StylesApiProps<DeviceFactory>,
    ElementProps<'div', 'color'> {}

export type DeviceLaptopFactory = Factory<{
  props: DeviceLaptopProps;
  ref: HTMLDivElement;
  stylesNames: DeviceStylesNames;
  vars: DeviceCssVariables;
}>;

export const DeviceLaptop = factory<DeviceLaptopFactory>((_props) => {
  const props = useProps('DeviceLaptop', null, _props);
  return <DeviceFrame {...props} part="DeviceLaptop" type="laptop" />;
});

DeviceLaptop.classes = classes;
DeviceLaptop.displayName = 'DeviceLaptop';
