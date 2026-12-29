import { Device } from '@gfazioli/mantine-device';
import { MantineDemo } from '@mantinex/demo';

const code = `
import { Device } from '@gfazioli/mantine-device';

function Demo() {
  return (
    <Device.Browser url="gfazioli.github.io/mantine-led" size={640} mx="auto">
      <Device.Screen width={1280}>
        <iframe
          src="https://gfazioli.github.io/mantine-led/"
          title="Mantine LED documentation"
          loading="lazy"
          style={{ display: 'block', width: '100%', height: '100%', border: 0 }}
        />
      </Device.Screen>
    </Device.Browser>
  );
}
`;

function Demo() {
  return (
    <Device.Browser url="gfazioli.github.io/mantine-led" size={640} mx="auto">
      <Device.Screen width={1280}>
        <iframe
          src="https://gfazioli.github.io/mantine-led/"
          title="Mantine LED documentation"
          loading="lazy"
          style={{ display: 'block', width: '100%', height: '100%', border: 0 }}
        />
      </Device.Screen>
    </Device.Browser>
  );
}

export const iframe: MantineDemo = {
  type: 'code',
  component: Demo,
  code: code,
  defaultExpanded: false,
};
