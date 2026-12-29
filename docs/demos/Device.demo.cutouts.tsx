import { Device } from '@gfazioli/mantine-device';
import { SimpleGrid } from '@mantine/core';
import { MantineDemo } from '@mantinex/demo';
import { Thermostat, useHome } from './_thermostat';
import { THERMOSTAT_FILES } from './_thermostat.source';

const code = ({ withSafeArea, ...props }: any) => `
import { Device } from '@gfazioli/mantine-device';
import { Thermostat, useHome } from './Thermostat';

function Demo() {
  const home = useHome();

  return (
    <Device.Phone${Object.entries(props)
      .map(([name, value]) => ` ${name}="${value}"`)
      .join('')} size={260} mx="auto">
      <Device.Screen${withSafeArea === false ? ' withSafeArea={false}' : ''}>
        <Thermostat home={home} />
      </Device.Screen>
    </Device.Phone>
  );
}
`;

function Demo({ withSafeArea, ...props }: any) {
  const home = useHome();

  return (
    // The grid lets the frame shrink beside the controls
    <SimpleGrid cols={1}>
      <Device.Phone {...props} size={260} mx="auto">
        <Device.Screen withSafeArea={withSafeArea}>
          <Thermostat home={home} />
        </Device.Screen>
      </Device.Phone>
    </SimpleGrid>
  );
}

export const cutouts: MantineDemo = {
  type: 'configurator',
  component: Demo,
  code: [{ fileName: 'Demo.tsx', language: 'tsx', code }, ...THERMOSTAT_FILES],
  controls: [
    {
      type: 'segmented',
      prop: 'cutout',
      initialValue: 'island',
      libraryValue: 'island',
      data: [
        { value: 'island', label: 'Island' },
        { value: 'notch', label: 'Notch' },
        { value: 'hole', label: 'Hole' },
        { value: 'none', label: 'None' },
      ],
    },
    {
      type: 'segmented',
      prop: 'orientation',
      initialValue: 'portrait',
      libraryValue: 'portrait',
      data: [
        { value: 'portrait', label: 'Portrait' },
        { value: 'landscape', label: 'Landscape' },
      ],
    },
    { type: 'boolean', prop: 'withSafeArea', initialValue: true, libraryValue: true },
  ],
};
