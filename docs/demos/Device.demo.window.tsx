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
    <Device.Window{{props}} mx="auto">
      <Device.Screen>
        <Thermostat home={home} />
      </Device.Screen>
    </Device.Window>
  );
}
`;

function Demo(props: any) {
  const home = useHome();

  return (
    // The grid lets the frame shrink beside the controls
    <SimpleGrid cols={1}>
      <Device.Window {...props} mx="auto">
        <Device.Screen>
          <Thermostat home={home} />
        </Device.Screen>
      </Device.Window>
    </SimpleGrid>
  );
}

export const window: MantineDemo = {
  type: 'configurator',
  component: Demo,
  code: [{ fileName: 'Demo.tsx', language: 'tsx', code }, ...THERMOSTAT_FILES],
  controls: [
    { type: 'string', prop: 'title', initialValue: 'Home', libraryValue: '' },
    {
      type: 'segmented',
      prop: 'controls',
      initialValue: 'start',
      libraryValue: 'start',
      data: [
        { value: 'start', label: 'Start' },
        { value: 'end', label: 'End' },
        { value: 'none', label: 'None' },
      ],
    },
    {
      type: 'number',
      prop: 'ratio',
      initialValue: 1.6,
      libraryValue: 1.6,
      min: 0.8,
      max: 2.4,
      step: 0.1,
    },
    {
      type: 'select',
      prop: 'color',
      initialValue: '',
      libraryValue: '',
      data: [
        { value: '', label: 'None' },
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
      prop: 'size',
      initialValue: 560,
      libraryValue: 560,
      min: 240,
      max: 720,
      step: 20,
    },
  ],
};
