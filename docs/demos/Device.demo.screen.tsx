import { Device } from '@gfazioli/mantine-device';
import { Group, Stack, Text } from '@mantine/core';
import { MantineDemo } from '@mantinex/demo';
import { Thermostat, useHome } from './_thermostat';
import { THERMOSTAT_FILES } from './_thermostat.source';

const code = `
import { Device } from '@gfazioli/mantine-device';
import { Group, Stack, Text } from '@mantine/core';
import { Thermostat, useHome } from './Thermostat';

function Demo() {
  const home = useHome();
  const app = <Thermostat home={home} />;

  return (
    <Group justify="center" align="flex-start" gap={40}>
      <Stack align="center">
        <Device.Phone size={210}>{app}</Device.Phone>
        <Text size="sm">No Device.Screen</Text>
      </Stack>
      <Stack align="center">
        <Device.Phone size={210}>
          <Device.Screen>{app}</Device.Screen>
        </Device.Phone>
        <Text size="sm">Device.Screen, 390px</Text>
      </Stack>
      <Stack align="center">
        <Device.Phone size={210}>
          <Device.Screen width={820}>{app}</Device.Screen>
        </Device.Phone>
        <Text size="sm">width={'{820}'}</Text>
      </Stack>
    </Group>
  );
}
`;

function Demo() {
  const home = useHome();
  const app = <Thermostat home={home} />;

  return (
    <Group justify="center" align="flex-start" gap={40}>
      <Stack align="center">
        <Device.Phone size={210}>{app}</Device.Phone>
        <Text size="sm">No Device.Screen</Text>
      </Stack>
      <Stack align="center">
        <Device.Phone size={210}>
          <Device.Screen>{app}</Device.Screen>
        </Device.Phone>
        <Text size="sm">Device.Screen, 390px</Text>
      </Stack>
      <Stack align="center">
        <Device.Phone size={210}>
          <Device.Screen width={820}>{app}</Device.Screen>
        </Device.Phone>
        <Text size="sm">width={'{820}'}</Text>
      </Stack>
    </Group>
  );
}

export const screen: MantineDemo = {
  type: 'code',
  component: Demo,
  code: [{ fileName: 'Demo.tsx', language: 'tsx', code }, ...THERMOSTAT_FILES],
  defaultExpanded: false,
};
