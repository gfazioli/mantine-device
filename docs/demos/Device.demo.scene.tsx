import { Device } from '@gfazioli/mantine-device';
import { Scene } from '@gfazioli/mantine-scene';
import { Box } from '@mantine/core';
import { MantineDemo } from '@mantinex/demo';
import { Thermostat, useHome } from './_thermostat';
import { THERMOSTAT_FILES } from './_thermostat.source';

const code = `
import { Device } from '@gfazioli/mantine-device';
import { Scene } from '@gfazioli/mantine-scene';
import { Box } from '@mantine/core';
import { Thermostat, useHome } from './Thermostat';

function Demo() {
  const home = useHome();

  return (
    <Box pos="relative" py={56} px="md" style={{ overflow: 'hidden', borderRadius: 12 }}>
      <Scene interactive>
        <Scene.Glow color="orange" size={520} blur={90} opacity={0.35} top="15%" left="30%" />
        <Scene.DotGrid opacity={0.3} fade="radial" />
      </Scene>
      <Device.Laptop tilt={14} size={560} pos="relative" mx="auto">
        <Device.Screen>
          <Thermostat home={home} />
        </Device.Screen>
      </Device.Laptop>
    </Box>
  );
}
`;

function Demo() {
  const home = useHome();

  return (
    <Box pos="relative" py={56} px="md" style={{ overflow: 'hidden', borderRadius: 12 }}>
      <Scene interactive>
        <Scene.Glow color="orange" size={520} blur={90} opacity={0.35} top="15%" left="30%" />
        <Scene.DotGrid opacity={0.3} fade="radial" />
      </Scene>
      <Device.Laptop tilt={14} size={560} pos="relative" mx="auto">
        <Device.Screen>
          <Thermostat home={home} />
        </Device.Screen>
      </Device.Laptop>
    </Box>
  );
}

export const scene: MantineDemo = {
  type: 'code',
  component: Demo,
  code: [{ fileName: 'Demo.tsx', language: 'tsx', code }, ...THERMOSTAT_FILES],
  defaultExpanded: false,
};
