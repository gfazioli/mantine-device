import { Device } from '@gfazioli/mantine-device';
import { Button, Center, Stack } from '@mantine/core';
import { MantineDemo } from '@mantinex/demo';
import { useState } from 'react';
import { Thermostat, useHome } from './_thermostat';
import { THERMOSTAT_FILES } from './_thermostat.source';

const code = `
import { Device } from '@gfazioli/mantine-device';
import { Button, Center, Stack } from '@mantine/core';
import { useState } from 'react';
import { Thermostat, useHome } from './Thermostat';

function Demo() {
  const home = useHome();
  const [landscape, setLandscape] = useState(false);

  return (
    <Stack align="center" gap="xl">
      <Center h={580} w="100%">
        <Device.Phone size={270} orientation={landscape ? 'landscape' : 'portrait'}>
          <Device.Screen>
            <Thermostat home={home} />
          </Device.Screen>
        </Device.Phone>
      </Center>
      <Button variant="default" onClick={() => setLandscape(!landscape)}>
        Turn the phone
      </Button>
    </Stack>
  );
}
`;

function Demo() {
  const home = useHome();
  const [landscape, setLandscape] = useState(false);

  return (
    <Stack align="center" gap="xl">
      <Center h={580} w="100%">
        <Device.Phone size={270} orientation={landscape ? 'landscape' : 'portrait'}>
          <Device.Screen>
            <Thermostat home={home} />
          </Device.Screen>
        </Device.Phone>
      </Center>
      <Button variant="default" onClick={() => setLandscape(!landscape)}>
        Turn the phone
      </Button>
    </Stack>
  );
}

export const orientation: MantineDemo = {
  type: 'code',
  component: Demo,
  code: [{ fileName: 'Demo.tsx', language: 'tsx', code }, ...THERMOSTAT_FILES],
  defaultExpanded: false,
};
