import { Device } from '@gfazioli/mantine-device';
import { Parallax } from '@gfazioli/mantine-parallax';
import { Badge, Box } from '@mantine/core';
import { MantineDemo } from '@mantinex/demo';
import { Thermostat, useHome } from './_thermostat';
import { THERMOSTAT_FILES } from './_thermostat.source';

const code = `
import { Device } from '@gfazioli/mantine-device';
import { Parallax } from '@gfazioli/mantine-parallax';
import { Badge, Box } from '@mantine/core';
import { Thermostat, useHome } from './Thermostat';

function Demo() {
  const home = useHome();

  return (
    <Box maw={520} mx="auto" py={48} px="lg">
      <Parallax threshold={24}>
        <Device.Browser url="home.example" size={520} withShadow={false}>
          <Device.Screen>
            <Thermostat home={home} />
          </Device.Screen>
        </Device.Browser>
        <Parallax.Layer depth={0} z={60} pos="absolute" top={-14} right={-18}>
          <Badge size="xl" color="orange">
            Heating
          </Badge>
        </Parallax.Layer>
        <Parallax.Layer depth={0} z={90} pos="absolute" bottom={40} left={-24}>
          <Badge size="xl" color="blue">
            3 rooms
          </Badge>
        </Parallax.Layer>
      </Parallax>
    </Box>
  );
}
`;

function Demo() {
  const home = useHome();

  return (
    <Box maw={520} mx="auto" py={48} px="lg">
      <Parallax threshold={24}>
        <Device.Browser url="home.example" size={520} withShadow={false}>
          <Device.Screen>
            <Thermostat home={home} />
          </Device.Screen>
        </Device.Browser>
        <Parallax.Layer depth={0} z={60} pos="absolute" top={-14} right={-18}>
          <Badge size="xl" color="orange">
            Heating
          </Badge>
        </Parallax.Layer>
        <Parallax.Layer depth={0} z={90} pos="absolute" bottom={40} left={-24}>
          <Badge size="xl" color="blue">
            3 rooms
          </Badge>
        </Parallax.Layer>
      </Parallax>
    </Box>
  );
}

export const parallax: MantineDemo = {
  type: 'code',
  component: Demo,
  code: [{ fileName: 'Demo.tsx', language: 'tsx', code }, ...THERMOSTAT_FILES],
  defaultExpanded: false,
};
