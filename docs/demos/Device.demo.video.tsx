import { Device } from '@gfazioli/mantine-device';
import { Video } from '@gfazioli/mantine-video';
import { Button, Stack } from '@mantine/core';
import { useInViewport } from '@mantine/hooks';
import { MantineDemo } from '@mantinex/demo';
import { useState } from 'react';

const code = `
import { Device } from '@gfazioli/mantine-device';
import { Video } from '@gfazioli/mantine-video';
import { Button, Stack } from '@mantine/core';
import { useInViewport } from '@mantine/hooks';
import { useState } from 'react';

const videos = 'https://gfazioli.github.io/mantine-video/videos';

function Demo() {
  const [open, setOpen] = useState(true);
  const { ref, inViewport } = useInViewport();

  return (
    <Stack ref={ref} align="center" gap="xl">
      <Device.Laptop open={open} cutout="notch" size={620}>
        <Video
          asBackground
          src={\`\${videos}/showcase.mp4\`}
          poster={\`\${videos}/showcase-poster.jpg\`}
          playing={open && inViewport}
        />
      </Device.Laptop>
      <Button variant="default" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? 'Close the lid' : 'Open the lid'}
      </Button>
    </Stack>
  );
}
`;

const videos = 'https://gfazioli.github.io/mantine-video/videos';

function Demo() {
  const [open, setOpen] = useState(true);
  const { ref, inViewport } = useInViewport();

  return (
    <Stack ref={ref} align="center" gap="xl">
      <Device.Laptop open={open} cutout="notch" size={620}>
        <Video
          asBackground
          src={`${videos}/showcase.mp4`}
          poster={`${videos}/showcase-poster.jpg`}
          playing={open && inViewport}
        />
      </Device.Laptop>
      <Button variant="default" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? 'Close the lid' : 'Open the lid'}
      </Button>
    </Stack>
  );
}

export const video: MantineDemo = {
  type: 'code',
  component: Demo,
  code: code,
  defaultExpanded: false,
};
