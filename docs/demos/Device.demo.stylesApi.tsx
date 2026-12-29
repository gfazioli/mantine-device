import { Device } from '@gfazioli/mantine-device';
import { SimpleGrid } from '@mantine/core';
import { MantineDemo } from '@mantinex/demo';
import { DeviceStylesApi } from '../styles-api/Device.styles-api';

const code = `
import { Device } from '@gfazioli/mantine-device';

function Demo() {
  return (
    <Device.Laptop{{props}} size={480} mx="auto">
      <Device.Screen />
    </Device.Laptop>
  );
}
`;

function Demo(props: any) {
  return (
    // The grid lets the frame shrink beside the controls
    <SimpleGrid cols={1}>
      <Device.Laptop {...props} size={480} mx="auto">
        <Device.Screen />
      </Device.Laptop>
    </SimpleGrid>
  );
}

export const stylesApi: MantineDemo = {
  type: 'styles-api',
  data: DeviceStylesApi,
  component: Demo,
  code,
};
