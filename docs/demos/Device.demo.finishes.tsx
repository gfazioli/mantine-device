import { Device } from '@gfazioli/mantine-device';
import { Center, ColorInput, Flex, Stack, Text } from '@mantine/core';
import { MantineDemo } from '@mantinex/demo';
import { useState } from 'react';

const code = `
import { Device } from '@gfazioli/mantine-device';
import { Center, ColorInput, Flex, Stack, Text } from '@mantine/core';
import { useState } from 'react';

function Demo() {
  const [color, setColor] = useState('#7048e8');

  return (
    <Stack align="center" gap="xl">
      <Flex wrap="wrap" justify="center" gap={28}>
        {['graphite', 'silver', 'sand', 'teal', color].map((finish, index) => (
          <Device.Phone key={index} size={116} color={finish}>
            <Device.Screen>
              <Center h="100%">
                <Text fz={56} fw={700}>
                  {finish}
                </Text>
              </Center>
            </Device.Screen>
          </Device.Phone>
        ))}
      </Flex>
      <ColorInput label="Your color" value={color} onChange={setColor} />
    </Stack>
  );
}
`;

function Demo() {
  const [color, setColor] = useState('#7048e8');

  return (
    <Stack align="center" gap="xl">
      <Flex wrap="wrap" justify="center" gap={28}>
        {['graphite', 'silver', 'sand', 'teal', color].map((finish, index) => (
          <Device.Phone key={index} size={116} color={finish}>
            <Device.Screen>
              <Center h="100%">
                <Text fz={56} fw={700}>
                  {finish}
                </Text>
              </Center>
            </Device.Screen>
          </Device.Phone>
        ))}
      </Flex>
      <ColorInput label="Your color" value={color} onChange={setColor} />
    </Stack>
  );
}

export const finishes: MantineDemo = {
  type: 'code',
  component: Demo,
  code: code,
  defaultExpanded: false,
};
