import { Device } from '@gfazioli/mantine-device';
import { SimpleGrid } from '@mantine/core';
import { MantineDemo } from '@mantinex/demo';
import { Thermostat, useHome } from './_thermostat';
import { THERMOSTAT_FILES } from './_thermostat.source';

const code = `
import { Device } from '@gfazioli/mantine-device';
import { Thermostat, useHome } from './Thermostat';

function Demo() {
  const home = useHome();

  return (
    <Device.Laptop{{props}} mx="auto">
      <Device.Screen>
        <Thermostat home={home} />
      </Device.Screen>
    </Device.Laptop>
  );
}
`;

function Demo(props: any) {
  const home = useHome();

  return (
    // The grid lets the frame shrink beside the controls
    <SimpleGrid cols={1}>
      <Device.Laptop {...props} mx="auto">
        <Device.Screen>
          <Thermostat home={home} />
        </Device.Screen>
      </Device.Laptop>
    </SimpleGrid>
  );
}

export const configurator: MantineDemo = {
  type: 'configurator',
  component: Demo,
  code: [{ fileName: 'Demo.tsx', language: 'tsx', code }, ...THERMOSTAT_FILES],
  controls: [
    { type: 'boolean', prop: 'open', initialValue: true, libraryValue: true },
    {
      type: 'select',
      prop: 'color',
      initialValue: 'silver',
      libraryValue: 'graphite',
      data: [
        { value: 'graphite', label: 'graphite' },
        { value: 'silver', label: 'silver' },
        { value: 'sand', label: 'sand' },
        { value: 'blue', label: 'blue' },
        { value: 'grape.7', label: 'grape.7' },
        { value: '#e8590c', label: '#e8590c' },
      ],
    },
    {
      type: 'number',
      prop: 'tilt',
      initialValue: 10,
      libraryValue: 0,
      min: 0,
      max: 20,
      step: 1,
    },
    {
      type: 'number',
      prop: 'size',
      initialValue: 560,
      libraryValue: 640,
      min: 240,
      max: 720,
      step: 20,
    },
    { type: 'boolean', prop: 'withShadow', initialValue: true, libraryValue: true },
    {
      type: 'segmented',
      prop: 'cutout',
      initialValue: 'none',
      libraryValue: 'none',
      data: [
        { value: 'none', label: 'None' },
        { value: 'notch', label: 'Notch' },
      ],
    },
  ],
};
