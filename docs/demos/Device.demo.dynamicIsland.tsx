import { Device } from '@gfazioli/mantine-device';
import { DynamicIsland } from '@gfazioli/mantine-dynamic-island';
import { Text } from '@mantine/core';
import { MantineDemo } from '@mantinex/demo';
import { IconFlameFilled } from '@tabler/icons-react';
import { Thermostat, useHome } from './_thermostat';
import { THERMOSTAT_FILES } from './_thermostat.source';

const code = `
import { Device } from '@gfazioli/mantine-device';
import { DynamicIsland } from '@gfazioli/mantine-dynamic-island';
import { Text } from '@mantine/core';
import { IconFlameFilled } from '@tabler/icons-react';
import { Thermostat, useHome } from './Thermostat';

function Demo() {
  const home = useHome();

  return (
    <Device.Phone cutout="none" mx="auto">
      <Device.Screen>
        <DynamicIsland position="top" offset={12} size={36}>
          <DynamicIsland.Compact leading={<IconFlameFilled size={14} />} trailing="12 min">
            {home.room}
          </DynamicIsland.Compact>
          <DynamicIsland.Expanded>
            <Text fw={700}>{home.room} is warming up</Text>
            <Text fz="sm" opacity={0.7}>
              {home.temperature.toFixed(1)}° in 12 minutes
            </Text>
          </DynamicIsland.Expanded>
        </DynamicIsland>
        <div style={{ boxSizing: 'border-box', height: '100%', paddingTop: 54 }}>
          <Thermostat home={home} />
        </div>
      </Device.Screen>
    </Device.Phone>
  );
}
`;

function Demo() {
  const home = useHome();

  return (
    <Device.Phone cutout="none" mx="auto">
      <Device.Screen>
        <DynamicIsland position="top" offset={12} size={36}>
          <DynamicIsland.Compact leading={<IconFlameFilled size={14} />} trailing="12 min">
            {home.room}
          </DynamicIsland.Compact>
          <DynamicIsland.Expanded>
            <Text fw={700}>{home.room} is warming up</Text>
            <Text fz="sm" opacity={0.7}>
              {home.temperature.toFixed(1)}° in 12 minutes
            </Text>
          </DynamicIsland.Expanded>
        </DynamicIsland>
        <div style={{ boxSizing: 'border-box', height: '100%', paddingTop: 54 }}>
          <Thermostat home={home} />
        </div>
      </Device.Screen>
    </Device.Phone>
  );
}

export const dynamicIsland: MantineDemo = {
  type: 'code',
  component: Demo,
  code: [{ fileName: 'Demo.tsx', language: 'tsx', code }, ...THERMOSTAT_FILES],
  defaultExpanded: false,
};
