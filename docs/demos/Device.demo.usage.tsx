import { Device } from '@gfazioli/mantine-device';
import { Button, Stack, Switch, Text, TextInput, Title } from '@mantine/core';
import { MantineDemo } from '@mantinex/demo';
import { useState } from 'react';

const code = `
import { Device } from '@gfazioli/mantine-device';
import { Button, Stack, Switch, Text, TextInput, Title } from '@mantine/core';
import { useState } from 'react';

function Demo() {
  const [name, setName] = useState('');

  return (
    <Device.Phone mx="auto">
      <Device.Screen>
        <Stack p="lg" gap="lg">
          <Title order={2}>Hello{name && \`, \${name}\`}</Title>
          <Text c="dimmed">This is a real form, laid out 390px wide and scaled to the glass.</Text>
          <TextInput
            size="md"
            label="Your name"
            placeholder="Type it here"
            value={name}
            onChange={(event) => setName(event.currentTarget.value)}
          />
          <Switch size="md" label="Send me the news" defaultChecked />
          <Button size="md" disabled={!name}>
            Continue
          </Button>
        </Stack>
      </Device.Screen>
    </Device.Phone>
  );
}
`;

function Demo() {
  const [name, setName] = useState('');

  return (
    <Device.Phone mx="auto">
      <Device.Screen>
        <Stack p="lg" gap="lg">
          <Title order={2}>Hello{name && `, ${name}`}</Title>
          <Text c="dimmed">This is a real form, laid out 390px wide and scaled to the glass.</Text>
          <TextInput
            size="md"
            label="Your name"
            placeholder="Type it here"
            value={name}
            onChange={(event) => setName(event.currentTarget.value)}
          />
          <Switch size="md" label="Send me the news" defaultChecked />
          <Button size="md" disabled={!name}>
            Continue
          </Button>
        </Stack>
      </Device.Screen>
    </Device.Phone>
  );
}

export const usage: MantineDemo = {
  type: 'code',
  component: Demo,
  code: code,
  defaultExpanded: false,
};
