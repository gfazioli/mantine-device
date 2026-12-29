import { Device } from '@gfazioli/mantine-device';
import { Reflection } from '@gfazioli/mantine-reflection';
import { Center, Image } from '@mantine/core';
import { MantineDemo } from '@mantinex/demo';

const code = `
import { Device } from '@gfazioli/mantine-device';
import { Reflection } from '@gfazioli/mantine-reflection';
import { Center, Image } from '@mantine/core';

function Demo() {
  return (
    <Center pt="md" pb={110}>
      <Reflection shadow={false} reflectionDistance={6} reflectionOpacity={0.4} reflectionEnd={35}>
        <Device.Browser url="gfazioli.github.io/mantine-video" size={{ base: 280, sm: 480 }} withShadow={false}>
          <Image
            src="https://gfazioli.github.io/mantine-video/videos/manta-poster.jpg"
            alt="A manta ray under water"
            h="100%"
          />
        </Device.Browser>
      </Reflection>
    </Center>
  );
}
`;

function Demo() {
  return (
    <Center pt="md" pb={110}>
      <Reflection shadow={false} reflectionDistance={6} reflectionOpacity={0.4} reflectionEnd={35}>
        <Device.Browser
          url="gfazioli.github.io/mantine-video"
          size={{ base: 280, sm: 480 }}
          withShadow={false}
        >
          <Image
            src="https://gfazioli.github.io/mantine-video/videos/manta-poster.jpg"
            alt="A manta ray under water"
            h="100%"
          />
        </Device.Browser>
      </Reflection>
    </Center>
  );
}

export const reflection: MantineDemo = {
  type: 'code',
  component: Demo,
  code: code,
  defaultExpanded: false,
};
