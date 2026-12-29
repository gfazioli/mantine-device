import { Device } from '@gfazioli/mantine-device';
import { Button, Stack } from '@mantine/core';
import { useInViewport } from '@mantine/hooks';
import { MantineDemo } from '@mantinex/demo';
import { useEffect, useState } from 'react';
import { Thermostat, useHome } from './_thermostat';
import { THERMOSTAT_FILES } from './_thermostat.source';

const code = `
import { Device } from '@gfazioli/mantine-device';
import { Button, Stack } from '@mantine/core';
import { useInViewport } from '@mantine/hooks';
import { useEffect, useState } from 'react';
import { Thermostat, useHome } from './Thermostat';

function Demo() {
  const home = useHome();
  const [open, setOpen] = useState(false);
  const { ref, inViewport } = useInViewport<HTMLDivElement>();

  // The lid opens when the laptop comes into view
  useEffect(() => {
    if (inViewport) {
      setOpen(true);
    }
  }, [inViewport]);

  return (
    <Stack align="center" gap="xl" py="md">
      <Device.Laptop ref={ref} open={open} color="silver" tilt size={680}>
        <Device.Screen>
          <Thermostat home={home} />
        </Device.Screen>
      </Device.Laptop>
      <Button variant="default" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? 'Close the lid' : 'Open the lid'}
      </Button>
    </Stack>
  );
}
`;

function Demo() {
  const home = useHome();
  const [open, setOpen] = useState(false);
  const { ref, inViewport } = useInViewport<HTMLDivElement>();

  // The lid opens when the laptop comes into view
  useEffect(() => {
    if (inViewport) {
      setOpen(true);
    }
  }, [inViewport]);

  return (
    <Stack align="center" gap="xl" py="md">
      <Device.Laptop ref={ref} open={open} color="silver" tilt size={680}>
        <Device.Screen>
          <Thermostat home={home} />
        </Device.Screen>
      </Device.Laptop>
      <Button variant="default" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? 'Close the lid' : 'Open the lid'}
      </Button>
    </Stack>
  );
}

export const hero: MantineDemo = {
  type: 'code',
  component: Demo,
  code: [{ fileName: 'Demo.tsx', language: 'tsx', code }, ...THERMOSTAT_FILES],
  defaultExpanded: false,
};
