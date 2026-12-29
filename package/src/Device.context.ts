import { createSafeContext } from '@mantine/core';

/** Says that there is a frame around: what a screen needs from it is in CSS variables. */
export const [DeviceProvider, useDeviceContext] = createSafeContext<true>(
  'Device.Screen must be rendered inside a Device frame'
);
