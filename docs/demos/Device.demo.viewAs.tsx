import { Device } from '@gfazioli/mantine-device';
import { SegmentedControl, Stack } from '@mantine/core';
import { MantineDemo } from '@mantinex/demo';
import { useState } from 'react';
import { Thermostat, useHome } from './_thermostat';
import { THERMOSTAT_FILES } from './_thermostat.source';

const code = `
import { Device } from '@gfazioli/mantine-device';
import { SegmentedControl, Stack } from '@mantine/core';
import { useState } from 'react';
import { Thermostat, useHome } from './Thermostat';

type View = 'phone' | 'tablet' | 'laptop';

const sizes = { phone: 260, tablet: 420, laptop: 680 };

function Demo() {
  const home = useHome();
  const [view, setView] = useState<View>('phone');

  return (
    <Stack align="center" gap="xl">
      <SegmentedControl
        value={view}
        onChange={(value) => setView(value as View)}
        data={[
          { value: 'phone', label: 'Phone' },
          { value: 'tablet', label: 'Tablet' },
          { value: 'laptop', label: 'Laptop' },
        ]}
      />
      <Device type={view} size={sizes[view]}>
        <Device.Screen>
          <Thermostat home={home} />
        </Device.Screen>
      </Device>
    </Stack>
  );
}
`;

type View = 'phone' | 'tablet' | 'laptop';

const sizes = { phone: 260, tablet: 420, laptop: 680 };

function Demo() {
  const home = useHome();
  const [view, setView] = useState<View>('phone');

  return (
    <Stack align="center" gap="xl">
      <SegmentedControl
        value={view}
        onChange={(value) => setView(value as View)}
        data={[
          { value: 'phone', label: 'Phone' },
          { value: 'tablet', label: 'Tablet' },
          { value: 'laptop', label: 'Laptop' },
        ]}
      />
      <Device type={view} size={sizes[view]}>
        <Device.Screen>
          <Thermostat home={home} />
        </Device.Screen>
      </Device>
    </Stack>
  );
}

export const viewAs: MantineDemo = {
  type: 'code',
  component: Demo,
  code: [{ fileName: 'Demo.tsx', language: 'tsx', code }, ...THERMOSTAT_FILES],
  defaultExpanded: false,
};
