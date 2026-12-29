import { Device } from '@gfazioli/mantine-device';
import { Center } from '@mantine/core';
import { MantineDemo } from '@mantinex/demo';
import { MAX, MIN, Thermostat, useHome } from './_thermostat';
import { THERMOSTAT_FILES } from './_thermostat.source';

const code = `
import { Device } from '@gfazioli/mantine-device';
import { Center } from '@mantine/core';
import { MAX, MIN, Thermostat, useHome } from './Thermostat';

function Demo() {
  const home = useHome();

  return (
    <Center>
      <Device.Watch
        size={260}
        color="silver"
        strapColor="orange.7"
        crown={{
          value: home.temperature,
          onChange: home.setTemperature,
          label: 'Temperature',
          min: MIN,
          max: MAX,
          step: 0.5,
          valueText: (value) => \`\${value.toFixed(1)} degrees\`,
        }}
      >
        <Device.Screen>
          <Thermostat home={home} />
        </Device.Screen>
      </Device.Watch>
    </Center>
  );
}
`;

function Demo() {
  const home = useHome();

  return (
    <Center>
      <Device.Watch
        size={260}
        color="silver"
        strapColor="orange.7"
        crown={{
          value: home.temperature,
          onChange: home.setTemperature,
          label: 'Temperature',
          min: MIN,
          max: MAX,
          step: 0.5,
          valueText: (value) => `${value.toFixed(1)} degrees`,
        }}
      >
        <Device.Screen>
          <Thermostat home={home} />
        </Device.Screen>
      </Device.Watch>
    </Center>
  );
}

export const crown: MantineDemo = {
  type: 'code',
  component: Demo,
  code: [{ fileName: 'Demo.tsx', language: 'tsx', code }, ...THERMOSTAT_FILES],
  defaultExpanded: false,
};
