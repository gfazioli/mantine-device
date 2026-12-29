import type { DeviceFactory } from '@gfazioli/mantine-device';
import type { StylesApiData } from '../components/styles-api.types';

export const DeviceStylesApi: StylesApiData<DeviceFactory> = {
  selectors: {
    root: 'Root element, the box of the frame. Every frame has it',
    stage:
      'Holds the `perspective`. An `opacity`, a `filter` or a `mask` belongs on the root or above it: below here they flatten the 3D',
    rig: 'The point the frame turns about when it tilts. It has no size',
    glass: 'The display: it clips what is on it with the corners of the frame',
    screen: 'What the children land in, a container named `device`',
    body: 'Case of a phone, a tablet or a watch',
    edge: 'Three layers behind the case, its side while it tilts',
    button: 'Buttons of a phone, a tablet or a watch',
    cutout: 'What the camera takes from the screen: island, notch or hole',
    lens: 'The camera',
    strap: 'The two halves of the strap of a watch',
    crown: 'The crown of a watch',
    lid: 'Lid of a laptop, which turns about the hinge',
    front: 'Inside of the lid, around the display',
    back: 'Outside of the lid',
    deck: 'Base of a laptop',
    keyboard: 'Keyboard of a laptop',
    trackpad: 'Trackpad of a laptop',
    plane: 'The sides of the lid and of the base',
    shadow: 'Shadow of a laptop, on the floor',
    pane: 'Browser or window',
    bar: 'Bar of a browser or a window',
    controls: 'The three dots of the bar',
    address: 'Address of a browser',
    title: 'Title of a window',
  },

  vars: {
    root: {
      '--device-size': 'Width of the frame. Of a phone or a tablet, when upright',
      '--device-ratio': 'Width / height of the screen of a browser or a window',
      '--device-color': 'The color the tones of the frame are made from',
      '--device-strap-color': 'Color of the strap',
      '--device-transition-duration': 'Duration of the turn and of the lid',
    },
  },

  modifiers: [
    { modifier: 'data-type', selector: 'root', value: 'Which frame it is' },
    {
      modifier: 'data-orientation',
      selector: 'root',
      value: '`portrait` or `landscape`, on a phone and a tablet',
    },
    {
      modifier: 'data-finish',
      selector: 'root',
      value: '`graphite`, `silver` or `sand`, when `color` is one of them',
    },
    { modifier: 'data-tinted', selector: 'root', condition: '`color` is any other color' },
    { modifier: 'data-cutout', selector: ['root', 'cutout'], value: 'Value of `cutout`' },
    { modifier: 'data-closed', selector: 'root', condition: 'The laptop is shut' },
    { modifier: 'data-with-shadow', selector: 'root', condition: '`withShadow` prop is set' },
    {
      modifier: 'data-without-strap',
      selector: 'root',
      condition: '`withStrap` prop of a watch is `false`',
    },
    { modifier: 'data-tilting', selector: 'root', condition: 'The frame leans, or is going back' },
    {
      modifier: 'data-turning',
      selector: 'root',
      condition: 'A phone or a tablet is turning on its side, or back',
    },
    {
      modifier: 'data-side',
      selector: ['button', 'strap', 'plane', 'controls'],
      value: 'The side it is on',
    },
  ],
};

export const DeviceScreenStylesApi: StylesApiData<any> = {
  selectors: {
    root: 'Root element, as wide as `width` and scaled to the glass',
    viewport:
      'What the children land in, and what scrolls. A container named `device`, as large as what the camera leaves free',
  },

  vars: {
    root: {
      '--device-screen-width': 'Width of the layout in px, a number with no unit',
      '--device-screen-background': 'Background of the screen',
      '--device-safe-top': 'What the camera takes at the top, upright',
      '--device-safe-left': 'What the camera takes on the left, on its side',
      '--device-safe-right': 'What the camera takes on the right, on its side',
    },
  },

  modifiers: [
    {
      modifier: 'data-with-safe-area',
      selector: 'viewport',
      condition: '`withSafeArea` prop is set',
    },
    { modifier: 'data-scrollable', selector: 'viewport', condition: '`scrollable` prop is set' },
  ],
};
