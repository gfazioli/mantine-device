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
  DeviceWatchOwnProps,
} from './Device';
import { DeviceFrame } from './DeviceFrame';
import classes from './Device.module.css';

export interface DeviceWatchProps
  extends
    BoxProps,
    DeviceSharedProps,
    DeviceWatchOwnProps,
    StylesApiProps<DeviceFactory>,
    ElementProps<'div', 'color'> {}

export type DeviceWatchFactory = Factory<{
  props: DeviceWatchProps;
  ref: HTMLDivElement;
  stylesNames: DeviceStylesNames;
  vars: DeviceCssVariables;
}>;

export const DeviceWatch = factory<DeviceWatchFactory>((_props) => {
  const props = useProps('DeviceWatch', null, _props);
  return <DeviceFrame {...props} part="DeviceWatch" type="watch" />;
});

DeviceWatch.classes = classes;
DeviceWatch.displayName = 'DeviceWatch';
