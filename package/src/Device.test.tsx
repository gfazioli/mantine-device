import { MantineProvider, type MantineThemeOverride } from '@mantine/core';
import { act, cleanup, fireEvent, render as testingRender, screen } from '@testing-library/react';
import React, { createRef } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { Device, DeviceScreen, type DeviceProps } from './index';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

// oxlint-disable-next-line typescript/no-require-imports
const { renderToString } = require('react-dom/server.node') as {
  renderToString: (node: React.ReactNode) => string;
};
// jest-axe has no types of its own
// oxlint-disable-next-line typescript/no-require-imports
const { axe } = require('jest-axe') as {
  axe: (html: Element) => Promise<{ violations: { id: string }[] }>;
};

// jsdom has no PointerEvent, and without it a pointer has no type and no coordinates
class Pointer extends MouseEvent {
  pointerType: string;
  pointerId = 1;
  constructor(type: string, init: PointerEventInit = {}) {
    super(type, init);
    this.pointerType = init.pointerType ?? 'mouse';
  }
}
window.PointerEvent = Pointer as unknown as typeof PointerEvent;
HTMLElement.prototype.setPointerCapture = jest.fn();

// In the `test` environment of Mantine nothing moves, `default` is what a page has
const render = (
  node: React.ReactNode,
  env: 'test' | 'default' = 'test',
  theme?: MantineThemeOverride
) => {
  const ui = (next: React.ReactNode) => (
    <MantineProvider env={env} theme={theme}>
      {next}
    </MantineProvider>
  );
  const view = testingRender(ui(node));
  return {
    ...view,
    root: () => view.container.querySelector<HTMLElement>('.mantine-Device-root')!,
    part: (name: string) => view.container.querySelector<HTMLElement>(`.mantine-Device-${name}`),
    parts: (name: string) => view.container.querySelectorAll(`.mantine-Device-${name}`),
    css: () => [...view.container.querySelectorAll('style')].map((s) => s.textContent).join('\n'),
    update: (next: React.ReactNode) => view.rerender(ui(next)),
  };
};

const reduceMotion = (matches: boolean) =>
  (window.matchMedia as jest.Mock).mockImplementation((media: string) => ({
    matches: matches && media.includes('reduced-motion'),
    media,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
  }));

const frames = [
  ['phone', Device.Phone],
  ['tablet', Device.Tablet],
  ['laptop', Device.Laptop],
  ['watch', Device.Watch],
  ['browser', Device.Browser],
  ['window', Device.Window],
] as const;

describe('Device', () => {
  describe.each(frames)('%s', (type, Frame) => {
    it('draws its frame around live content', () => {
      const ref = createRef<HTMLDivElement>();
      const onClick = jest.fn();
      const { root, part } = render(
        <Frame ref={ref} id="frame" className="mine">
          <button type="button" onClick={onClick}>
            Press
          </button>
        </Frame>
      );
      expect(root()).toHaveAttribute('data-type', type);
      expect(root()).toHaveClass('mine');
      expect(ref.current).toBe(root());
      expect(part('screen')).toContainElement(screen.getByRole('button'));
      fireEvent.click(screen.getByRole('button'));
      expect(onClick).toHaveBeenCalledTimes(1);
    });

    it('is the same as Device with its type', () => {
      const own = render(<Frame>Content</Frame>).root();
      const generic = render(<Device type={type}>Content</Device>).root();
      const plain = (html: string) =>
        html
          .replaceAll(/ mantine-Device(Phone|Tablet|Laptop|Watch|Browser|Window)-\w+/g, '')
          .replaceAll(/__m__-[\w-]+/g, '');
      expect(plain(own.innerHTML)).toBe(plain(generic.innerHTML));
    });

    it('has no accessibility violations', async () => {
      const { container } = render(
        <Frame>
          <p>Content</p>
        </Frame>
      );
      expect((await axe(container)).violations).toEqual([]);
    });
  });

  it('is a phone by default', () => {
    const { root } = render(<Device />);
    expect(root()).toHaveAttribute('data-type', 'phone');
    expect(root()).toHaveAttribute('data-orientation', 'portrait');
    expect(root()).toHaveAttribute('data-finish', 'graphite');
    expect(root()).toHaveAttribute('data-with-shadow');
  });

  it('ignores the props another frame has', () => {
    const { root, part } = render(
      <Device type="watch" open={false} orientation="landscape" cutout="notch" url="x" title="t" />
    );
    expect(root()).not.toHaveAttribute('data-closed');
    expect(root()).not.toHaveAttribute('data-orientation');
    expect(part('cutout')).toBeNull();
    expect(part('bar')).toBeNull();
    expect(part('screen')).not.toHaveAttribute('inert');
  });

  describe('size and color', () => {
    it('writes the size in a style sheet, in rem', () => {
      expect(render(<Device.Phone />).css()).toContain('--device-size:calc(18.75rem');
      expect(render(<Device.Phone size={160} />).css()).toContain('--device-size:calc(10rem');
      expect(render(<Device.Phone size="50%" />).css()).toContain('--device-size:50%');
    });

    it('turns a responsive size into media queries, and starts from the default', () => {
      const css = render(<Device.Laptop size={{ sm: 320, lg: 640 }} />).css();
      expect(css).toContain('--device-size:calc(40rem');
      expect(css).toMatch(/min-width: 48em[^}]*--device-size:calc\(20rem/);
      expect(css).toMatch(/min-width: 75em[^}]*--device-size:calc\(40rem/);
    });

    it('has a ratio only on a browser and a window', () => {
      expect(render(<Device.Browser ratio={2} />).css()).toContain('--device-ratio:2');
      expect(render(<Device type="phone" ratio={2} />).css()).not.toContain('--device-ratio');
      expect(render(<Device.Window ratio={{ md: 2 }} />).css()).toContain('--device-ratio:1.6');
    });

    it('tells a finish from any other color', () => {
      const sand = render(<Device.Phone color="sand" />).root();
      expect(sand).toHaveAttribute('data-finish', 'sand');
      expect(sand).not.toHaveAttribute('data-tinted');

      const teal = render(<Device.Phone color="teal" />).root();
      expect(teal).not.toHaveAttribute('data-finish');
      expect(teal).toHaveAttribute('data-tinted');
      expect(teal.style.getPropertyValue('--device-color')).toBe('var(--mantine-color-teal-6)');

      const own = render(<Device.Phone color="#e8590c" />).root();
      expect(own.style.getPropertyValue('--device-color')).toBe('#e8590c');
    });

    it('takes an empty color for none', () => {
      const { root, update } = render(<Device.Window color="" />);
      expect(root()).not.toHaveAttribute('data-tinted');
      update(<Device.Phone color="" />);
      expect(root()).toHaveAttribute('data-finish', 'graphite');
    });

    it('gives a browser and a window no finish by default', () => {
      const { root } = render(<Device.Window />);
      expect(root()).not.toHaveAttribute('data-finish');
      expect(root()).not.toHaveAttribute('data-tinted');
    });
  });

  describe('cutout', () => {
    it('is an island on a phone, or what you ask for', () => {
      const { part, update } = render(<Device.Phone />);
      expect(part('cutout')).toHaveAttribute('data-cutout', 'island');
      update(<Device.Phone cutout="hole" />);
      expect(part('cutout')).toHaveAttribute('data-cutout', 'hole');
      update(<Device.Phone cutout="none" />);
      expect(part('cutout')).toBeNull();
    });

    it('is a camera in the frame of a laptop, or a notch', () => {
      const { part, parts, update } = render(<Device.Laptop />);
      expect(part('cutout')).toBeNull();
      expect(part('lens')).toBeInTheDocument();
      update(<Device.Laptop cutout="notch" />);
      expect(part('cutout')).toHaveAttribute('data-cutout', 'notch');
      expect(parts('lens')).toHaveLength(1);
    });
  });

  describe('laptop', () => {
    it('makes the screen inert when it is shut, and keeps what is on it', () => {
      const { root, part, update } = render(
        <Device.Laptop>
          <input defaultValue="" />
        </Device.Laptop>
      );
      const input = part('screen')!.querySelector('input')!;
      fireEvent.change(input, { target: { value: 'kept' } });
      expect(part('screen')).not.toHaveAttribute('inert');

      update(
        <Device.Laptop open={false}>
          <input defaultValue="" />
        </Device.Laptop>
      );
      expect(root()).toHaveAttribute('data-closed');
      expect(part('screen')).toHaveAttribute('inert');
      expect(part('screen')!.querySelector('input')).toBe(input);
      expect(input.value).toBe('kept');

      update(
        <Device.Laptop open>
          <input defaultValue="" />
        </Device.Laptop>
      );
      expect(part('screen')).not.toHaveAttribute('inert');
    });

    it('keeps the focus on the frame when it shuts on it', () => {
      const { root, update } = render(
        <Device.Laptop open>
          <button type="button">Inside</button>
        </Device.Laptop>
      );
      screen.getByRole('button').focus();
      update(
        <Device.Laptop open={false}>
          <button type="button">Inside</button>
        </Device.Laptop>
      );
      expect(document.activeElement).toBe(root());
      act(() => root().blur());
      expect(root()).not.toHaveAttribute('tabindex');
    });

    it('leaves the focus where it is when it is elsewhere', () => {
      const ui = (open: boolean) => (
        <>
          <button type="button">Outside</button>
          <Device.Laptop open={open}>Content</Device.Laptop>
        </>
      );
      const { root, update } = render(ui(true));
      screen.getByRole('button').focus();
      update(ui(false));
      expect(document.activeElement).toBe(screen.getByRole('button'));
      expect(root()).not.toHaveAttribute('tabindex');
    });

    it('frees the screen when a shut laptop becomes another device', () => {
      const { part, update } = render(<Device type="laptop" open={false} />);
      expect(part('screen')).toHaveAttribute('inert');
      update(<Device type="tablet" open={false} />);
      expect(part('screen')).not.toHaveAttribute('inert');
    });
  });

  describe('watch', () => {
    const crown = (
      props: Partial<{ value: number; step: number; min: number; max: number }> = {}
    ) => {
      const onChange = jest.fn();
      const view = render(
        <Device.Watch
          crown={{
            value: 20.5,
            onChange,
            label: 'Temperature',
            min: 15,
            max: 27,
            step: 0.5,
            valueText: (value) => `${value} degrees`,
            ...props,
          }}
        />
      );
      return { ...view, onChange, slider: screen.getByRole('slider') };
    };

    it('has a strap and a crown that are drawings, and can go without', () => {
      const { root, parts, part, update } = render(<Device.Watch />);
      expect(parts('strap')).toHaveLength(2);
      expect(part('crown')).toHaveAttribute('aria-hidden');
      expect(screen.queryByRole('slider')).toBeNull();
      update(<Device.Watch withStrap={false} crown={false} />);
      expect(parts('strap')).toHaveLength(0);
      expect(part('crown')).toBeNull();
      expect(root()).toHaveAttribute('data-without-strap');
    });

    it('makes the crown a slider with a name and a value', async () => {
      const { slider, container } = crown();
      expect(slider).toHaveAccessibleName('Temperature');
      expect(slider).toHaveAttribute('aria-valuemin', '15');
      expect(slider).toHaveAttribute('aria-valuemax', '27');
      expect(slider).toHaveAttribute('aria-valuenow', '20.5');
      expect(slider).toHaveAttribute('aria-valuetext', '20.5 degrees');
      expect((await axe(container)).violations).toEqual([]);
    });

    it.each([
      ['ArrowUp', 21],
      ['ArrowRight', 21],
      ['ArrowDown', 20],
      ['ArrowLeft', 20],
      ['PageUp', 22.5],
      ['PageDown', 18.5],
      ['Home', 15],
      ['End', 27],
    ])('answers %s', (key, value) => {
      const { slider, onChange } = crown();
      expect(fireEvent.keyDown(slider, { key })).toBe(false);
      expect(onChange).toHaveBeenCalledWith(value);
    });

    it('leaves every other key to the page', () => {
      const { slider, onChange } = crown();
      expect(fireEvent.keyDown(slider, { key: 'a' })).toBe(true);
      expect(fireEvent.keyDown(slider, { key: 'ArrowUp', metaKey: true })).toBe(true);
      expect(onChange).not.toHaveBeenCalled();
    });

    it('stops at its ends and never calls with the value it has', () => {
      const { slider, onChange } = crown({ value: 27 });
      fireEvent.keyDown(slider, { key: 'ArrowUp' });
      fireEvent.keyDown(slider, { key: 'End' });
      expect(onChange).not.toHaveBeenCalled();
    });

    it('never goes over a maximum between two steps', () => {
      const { slider, onChange } = crown({ value: 2, min: 0, max: 2.5, step: 1 });
      fireEvent.keyDown(slider, { key: 'ArrowUp' });
      expect(onChange).toHaveBeenLastCalledWith(2.5);
      fireEvent.keyDown(slider, { key: 'End' });
      expect(onChange).toHaveBeenLastCalledWith(2.5);
    });

    it('goes to an end between two steps', () => {
      const { slider, onChange } = crown({ value: 2.4, min: 0, max: 2.4, step: 1 });
      fireEvent.keyDown(slider, { key: 'End' });
      expect(onChange).not.toHaveBeenCalled();
      fireEvent.keyDown(slider, { key: 'Home' });
      expect(onChange).toHaveBeenLastCalledWith(0);
    });

    it('starts no selection of text', () => {
      const { slider } = crown();
      expect(fireEvent(slider, new Event('selectstart', { bubbles: true, cancelable: true }))).toBe(
        false
      );
    });

    it('has no tail of decimals', () => {
      const { slider, onChange } = crown({ value: 0.2, step: 0.1, min: 0 });
      fireEvent.keyDown(slider, { key: 'ArrowUp' });
      expect(onChange).toHaveBeenCalledWith(0.3);
    });

    it('turns with a drag, up for more', () => {
      const { slider, onChange } = crown();
      fireEvent.pointerMove(slider, { clientY: 50 });
      expect(onChange).not.toHaveBeenCalled();
      fireEvent.pointerDown(slider, { button: 0, clientY: 100 });
      fireEvent.pointerMove(slider, { clientY: 82 });
      expect(onChange).toHaveBeenLastCalledWith(22);
      fireEvent.pointerMove(slider, { clientY: 112 });
      expect(onChange).toHaveBeenLastCalledWith(19.5);
      fireEvent.pointerUp(slider);
      onChange.mockClear();
      fireEvent.pointerMove(slider, { clientY: 0 });
      expect(onChange).not.toHaveBeenCalled();
    });

    it('does not turn with the right button', () => {
      const { slider, onChange } = crown();
      fireEvent.pointerDown(slider, { button: 2, clientY: 100 });
      fireEvent.pointerMove(slider, { clientY: 50 });
      expect(onChange).not.toHaveBeenCalled();
    });
  });

  describe('browser and window', () => {
    it('hides the bar from assistive technology', () => {
      const { part, update } = render(<Device.Browser url="mantine.dev" />);
      expect(part('bar')).toHaveAttribute('aria-hidden');
      expect(part('address')).toHaveTextContent('mantine.dev');
      update(<Device.Window title="Notes" />);
      expect(part('title')).toHaveTextContent('Notes');
      expect(part('address')).toBeNull();
    });

    it('gives the title to the bar of a window, and to the element of any other frame', () => {
      expect(render(<Device.Window title="Notes" />).root()).not.toHaveAttribute('title');
      expect(render(<Device.Browser title="A page" />).root()).toHaveAttribute('title', 'A page');
    });

    it('puts the three dots on a side, or nowhere', () => {
      const { part, update } = render(<Device.Window />);
      expect(part('controls')).toHaveAttribute('data-side', 'start');
      update(<Device.Window controls="end" />);
      expect(part('controls')).toHaveAttribute('data-side', 'end');
      update(<Device.Window controls="none" />);
      expect(part('controls')).toBeNull();
    });
  });

  describe('tilt', () => {
    let frame: FrameRequestCallback[] = [];
    const run = (ms = 0) => {
      const queue = frame;
      frame = [];
      queue.forEach((callback) => callback(ms));
    };

    beforeEach(() => {
      frame = [];
      jest.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => frame.push(cb));
      jest.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({
        left: 0,
        top: 0,
        width: 100,
        height: 100,
      } as DOMRect);
    });
    afterEach(() => {
      jest.restoreAllMocks();
      reduceMotion(false);
    });

    const settle = () => {
      for (let ms = 16; ms < 6000 && frame.length; ms += 16) {
        run(ms);
      }
    };
    const angle = (rig: HTMLElement | null, axis: 'x' | 'y') =>
      parseFloat(rig!.style.getPropertyValue(`--device-tilt-${axis}`));

    it('leans towards the pointer, comes back and stops', () => {
      const { root, part } = render(<Device.Phone tilt />, 'default');
      fireEvent.pointerMove(root(), { clientX: 100, clientY: 0 });
      expect(root()).toHaveAttribute('data-tilting');
      settle();
      expect(angle(part('rig'), 'y')).toBeCloseTo(10, 1);
      expect(angle(part('rig'), 'x')).toBeCloseTo(6, 1);
      expect(frame).toHaveLength(0);

      fireEvent.pointerLeave(root());
      settle();
      expect(root()).not.toHaveAttribute('data-tilting');
      expect(part('rig')!.style.getPropertyValue('--device-tilt-y')).toBe('');
      expect(frame).toHaveLength(0);
    });

    it('takes an angle, up to 20 degrees', () => {
      const { root, part, update } = render(<Device.Phone tilt={4} />, 'default');
      fireEvent.pointerMove(root(), { clientX: 0, clientY: 50 });
      settle();
      expect(angle(part('rig'), 'y')).toBeCloseTo(-4, 1);
      update(<Device.Phone tilt={90} />);
      fireEvent.pointerMove(root(), { clientX: 0, clientY: 50 });
      settle();
      expect(angle(part('rig'), 'y')).toBeCloseTo(-20, 1);
    });

    it.each([
      ['a finger', <Device.Phone tilt />, { pointerType: 'touch' }, false],
      ['reduced motion', <Device.Phone tilt />, {}, true],
      ['no tilt', <Device.Phone />, {}, false],
      ['a tilt of 0', <Device.Phone tilt={0} />, {}, false],
    ])('stays still with %s', (_, ui, init, reduced) => {
      reduceMotion(reduced);
      const { root } = render(ui, 'default');
      fireEvent.pointerMove(root(), { clientX: 100, clientY: 0, ...init });
      expect(root()).not.toHaveAttribute('data-tilting');
      expect(frame).toHaveLength(0);
    });

    it('goes flat when the prop is taken away', () => {
      const { root, part, update } = render(<Device.Phone tilt />, 'default');
      fireEvent.pointerMove(root(), { clientX: 100, clientY: 0 });
      settle();
      update(<Device.Phone />);
      expect(root()).not.toHaveAttribute('data-tilting');
      expect(part('rig')!.style.getPropertyValue('--device-tilt-y')).toBe('');
    });
  });

  describe('orientation', () => {
    beforeEach(() => jest.useFakeTimers());
    afterEach(() => {
      jest.useRealTimers();
      reduceMotion(false);
    });

    it('turns for as long as its transition', () => {
      const { root, update } = render(<Device.Phone transitionDuration={400} />, 'default');
      expect(root()).not.toHaveAttribute('data-turning');
      update(<Device.Phone transitionDuration={400} orientation="landscape" />);
      expect(root()).toHaveAttribute('data-orientation', 'landscape');
      expect(root()).toHaveAttribute('data-turning');
      act(() => void jest.advanceTimersByTime(460));
      expect(root()).not.toHaveAttribute('data-turning');
      expect(root()).toHaveAttribute('data-orientation', 'landscape');
    });

    it('is simply on its side with reduced motion, and when it starts there', () => {
      const first = render(<Device.Tablet orientation="landscape" />, 'default');
      expect(first.root()).not.toHaveAttribute('data-turning');
      reduceMotion(true);
      first.update(<Device.Tablet orientation="portrait" />);
      expect(first.root()).toHaveAttribute('data-orientation', 'portrait');
      expect(first.root()).not.toHaveAttribute('data-turning');
    });
  });

  describe('Device.Screen', () => {
    const layout = () => document.querySelector<HTMLElement>('.mantine-DeviceScreen-root')!;
    const viewport = () => document.querySelector<HTMLElement>('.mantine-DeviceScreen-viewport')!;

    it('throws outside a frame', () => {
      const error = jest.spyOn(console, 'error').mockImplementation(() => {});
      expect(() => render(<DeviceScreen />)).toThrow(/must be rendered inside/);
      error.mockRestore();
    });

    it('takes a width, and one for each breakpoint', () => {
      const { css } = render(
        <Device.Phone>
          <Device.Screen width={{ base: 390, md: 820 }} />
        </Device.Phone>
      );
      expect(css()).toContain('--device-screen-width:390');
      expect(css()).toMatch(/min-width: 62em[^}]*--device-screen-width:820/);
    });

    it('leaves the width to the frame by default', () => {
      const { css } = render(
        <Device.Phone>
          <Device.Screen />
        </Device.Phone>
      );
      expect(css()).not.toContain('--device-screen-width');
    });

    it('is reached by the keyboard only when it scrolls', () => {
      const { update } = render(
        <Device.Phone>
          <Device.Screen />
        </Device.Phone>
      );
      expect(viewport()).not.toHaveAttribute('tabindex');
      expect(viewport()).toHaveAttribute('data-with-safe-area');
      update(
        <Device.Phone>
          <Device.Screen scrollable withSafeArea={false} />
        </Device.Phone>
      );
      expect(viewport()).toHaveAttribute('tabindex', '0');
      expect(viewport()).toHaveAttribute('data-scrollable');
      expect(viewport()).not.toHaveAttribute('data-with-safe-area');
    });

    it('hands out what scrolls', () => {
      const root = createRef<HTMLDivElement>();
      const scroller = createRef<HTMLDivElement>();
      const onScroll = jest.fn();
      render(
        <Device.Phone>
          <Device.Screen
            ref={root}
            scrollable
            viewportRef={scroller}
            viewportProps={{ onScroll, 'aria-label': 'Messages', className: 'mine' }}
          />
        </Device.Phone>
      );
      expect(root.current).toBe(layout());
      expect(scroller.current).toBe(viewport());
      expect(viewport()).toHaveClass('mine', 'mantine-DeviceScreen-viewport');
      expect(viewport()).toHaveAttribute('aria-label', 'Messages');
      fireEvent.scroll(viewport());
      expect(onScroll).toHaveBeenCalledTimes(1);
    });

    it('takes a background of the theme', () => {
      render(
        <Device.Phone>
          <Device.Screen bg="blue.6" />
        </Device.Phone>
      );
      expect(layout().style.getPropertyValue('--device-screen-background')).toBe(
        'var(--mantine-color-blue-6)'
      );
      const own = { '--device-screen-background': 'red' } as React.CSSProperties;
      cleanup();
      render(
        <Device.Phone>
          <Device.Screen style={own} />
        </Device.Phone>
      );
      expect(layout().style.getPropertyValue('--device-screen-background')).toBe('red');
    });
  });

  it('hides everything it draws', () => {
    const { container } = render(
      <>
        {frames.map(([type, Frame]) => (
          <Frame key={type} />
        ))}
      </>
    );
    for (const name of ['button', 'edge', 'strap', 'crown', 'lens', 'plane', 'bar', 'deck']) {
      const drawn = container.querySelectorAll(`.mantine-Device-${name}`);
      expect(drawn.length).toBeGreaterThan(0);
      drawn.forEach((element) => expect(element.closest('[aria-hidden]')).not.toBeNull());
    }
  });

  it('takes props and classes from the theme, for all frames or for one', () => {
    const theme: MantineThemeOverride = {
      components: {
        Device: { defaultProps: { color: 'silver' }, classNames: { glass: 'any-glass' } },
        DevicePhone: { defaultProps: { cutout: 'hole' }, classNames: { glass: 'phone-glass' } },
      },
    };
    const phone = render(<Device.Phone />, 'test', theme);
    expect(phone.root()).toHaveAttribute('data-finish', 'silver');
    expect(phone.part('cutout')).toHaveAttribute('data-cutout', 'hole');
    expect(phone.part('glass')).toHaveClass('any-glass', 'phone-glass');
    const tablet = render(<Device.Tablet />, 'test', theme);
    expect(tablet.part('glass')).toHaveClass('any-glass');
    expect(tablet.part('glass')).not.toHaveClass('phone-glass');
  });

  describe('server', () => {
    const page = (props: Partial<DeviceProps>) => (
      <MantineProvider>
        <Device {...props}>
          <Device.Screen width={{ base: 390, md: 820 }}>
            <button type="button">Press</button>
          </Device.Screen>
        </Device>
      </MantineProvider>
    );

    it.each(frames)('hydrates a %s with no mismatch', async (type) => {
      const error = jest.spyOn(console, 'error').mockImplementation(() => {});
      const ui = page({ type, tilt: true, size: { base: 200, sm: 300 } });
      const host = document.createElement('div');
      host.innerHTML = renderToString(ui);
      const root = await act(async () => hydrateRoot(host, ui));
      expect(error).not.toHaveBeenCalled();
      await act(async () => root.unmount());
      error.mockRestore();
    });

    it('sends a shut laptop that works with no script', () => {
      const html = renderToString(page({ type: 'laptop', open: false }));
      expect(html).toContain('data-closed="true"');
      expect(html).not.toContain('inert');
    });
  });

  // A gradient changes at once, whatever its transition says: the deck lost its metal while the lid came down
  it('keeps the metal of the deck until the lid is down', () => {
    const css = readFileSync(join(__dirname, 'Device.module.css'), 'utf8');
    const timed = [...css.matchAll(/transition:([^;]+);/g)].map(([, value]) => value);
    expect(timed.length).toBeGreaterThan(5);
    expect(timed.filter((value) => /\b(background|background-image|all)\b/.test(value))).toEqual(
      []
    );

    const deck = css.slice(css.indexOf('\n.deck {'));
    const shut = deck.slice(deck.indexOf('.root[data-closed]'), deck.indexOf('}'));
    // The same two shadows as open, or the browser swaps them at once
    expect(css).toMatch(/--_deck-edge:\s*0 calc\([^;]*,\s*inset 0 0 0 [^;]*;/);
    expect(shut).toMatch(/box-shadow:\s*0 0 [^;]*,\s*inset 0 0 0 [^;]*;/);
    expect(shut).toContain('transition: box-shadow 0s calc(var(--_duration) * 0.8)');
    expect(shut).not.toContain('background');
  });
});
