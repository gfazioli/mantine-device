import { Device } from '@gfazioli/mantine-device';
import { Flex } from '@mantine/core';
import { MantineDemo } from '@mantinex/demo';
import { Thermostat, useHome } from './_thermostat';
import { THERMOSTAT_FILES } from './_thermostat.source';

const code = `
import { Device } from '@gfazioli/mantine-device';
import { Flex } from '@mantine/core';
import { Thermostat, useHome } from './Thermostat';

function Demo() {
  const home = useHome();
  const app = (
    <Device.Screen>
      <Thermostat home={home} />
    </Device.Screen>
  );

  return (
    <Flex wrap="wrap" justify="center" align="center" gap={48}>
      <Device.Laptop size={640}>{app}</Device.Laptop>
      <Device.Tablet size={300}>{app}</Device.Tablet>
      <Device.Phone size={190}>{app}</Device.Phone>
      <Device.Watch size={130}>{app}</Device.Watch>
    </Flex>
  );
}
`;

function Demo() {
  const home = useHome();
  const app = (
    <Device.Screen>
      <Thermostat home={home} />
    </Device.Screen>
  );

  return (
    <Flex wrap="wrap" justify="center" align="center" gap={48}>
      <Device.Laptop size={640}>{app}</Device.Laptop>
      <Device.Tablet size={300}>{app}</Device.Tablet>
      <Device.Phone size={190}>{app}</Device.Phone>
      <Device.Watch size={130}>{app}</Device.Watch>
    </Flex>
  );
}

export const screens: MantineDemo = {
  type: 'code',
  component: Demo,
  code: [{ fileName: 'Demo.tsx', language: 'tsx', code }, ...THERMOSTAT_FILES],
  defaultExpanded: false,
};
