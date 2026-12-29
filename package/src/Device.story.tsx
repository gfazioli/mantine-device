import { Box, Button, Group, Stack, Text } from '@mantine/core';
import React, { useState } from 'react';
import { Device, type DeviceType } from './index';

export default { title: 'Device' };

const types: DeviceType[] = ['phone', 'tablet', 'laptop', 'watch', 'browser', 'window'];

function App() {
  const [count, setCount] = useState(0);
  return (
    <Stack align="center" justify="center" h="100%">
      <Text fz={32}>{count}</Text>
      <Button onClick={() => setCount(count + 1)}>Add one</Button>
    </Stack>
  );
}

export function Frames() {
  return (
    <Group p={40} gap={40}>
      {types.map((type) => (
        <Device key={type} type={type} size={type === 'watch' ? 180 : 300} tilt>
          <Device.Screen>
            <App />
          </Device.Screen>
        </Device>
      ))}
    </Group>
  );
}

export function Lid() {
  const [open, setOpen] = useState(true);
  return (
    <Stack p={40} align="center">
      <Device.Laptop open={open} tilt>
        <Device.Screen>
          <App />
        </Device.Screen>
      </Device.Laptop>
      <Button aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? 'Close' : 'Open'}
      </Button>
    </Stack>
  );
}

export function Turn() {
  const [landscape, setLandscape] = useState(false);
  return (
    <Stack p={40} align="center">
      <Box h={640} w={640}>
        <Device.Phone mx="auto" orientation={landscape ? 'landscape' : 'portrait'}>
          <Device.Screen>
            <App />
          </Device.Screen>
        </Device.Phone>
      </Box>
      <Button onClick={() => setLandscape(!landscape)}>Turn</Button>
    </Stack>
  );
}

export function Crown() {
  const [value, setValue] = useState(20);
  return (
    <Box p={40}>
      <Device.Watch crown={{ value, onChange: setValue, label: 'Value' }} strapColor="orange">
        <Device.Screen>
          <Stack align="center" justify="center" h="100%">
            <Text fz={48}>{value}</Text>
          </Stack>
        </Device.Screen>
      </Device.Watch>
    </Box>
  );
}
