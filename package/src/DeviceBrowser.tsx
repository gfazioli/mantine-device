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
  DeviceBrowserOwnProps,
  DeviceCssVariables,
  DeviceFactory,
  DeviceSharedProps,
  DeviceStylesNames,
} from './Device';
import { DeviceFrame } from './DeviceFrame';
import classes from './Device.module.css';

export interface DeviceBrowserProps
  extends
    BoxProps,
    DeviceSharedProps,
    DeviceBrowserOwnProps,
    StylesApiProps<DeviceFactory>,
    ElementProps<'div', 'color'> {}

export type DeviceBrowserFactory = Factory<{
  props: DeviceBrowserProps;
  ref: HTMLDivElement;
  stylesNames: DeviceStylesNames;
  vars: DeviceCssVariables;
}>;

export const DeviceBrowser = factory<DeviceBrowserFactory>((_props) => {
  const props = useProps('DeviceBrowser', null, _props);
  return <DeviceFrame {...props} part="DeviceBrowser" type="browser" />;
});

DeviceBrowser.classes = classes;
DeviceBrowser.displayName = 'DeviceBrowser';
