import {
  Box,
  createVarsResolver,
  getThemeColor,
  parseThemeColor,
  rem,
  useMantineEnv,
  useProps,
  useRandomClassName,
  useStyles,
  type MantineColor,
  type MantineTheme,
} from '@mantine/core';
import { clamp, useMergedRef } from '@mantine/hooks';
import React, { useRef } from 'react';
import { Crown } from './Crown';
import type { DeviceFactory, DeviceProps } from './Device';
import { DeviceProvider } from './Device.context';
import { DeviceMediaVariables } from './DeviceMediaVariables';
import { Cutout, Laptop, Pane, Slab, Strap } from './drawings';
import { FRAME_SIZES, isFinish } from './frames';
import { useLid } from './use-lid';
import { useTilt } from './use-tilt';
import { useTurn } from './use-turn';
import classes from './Device.module.css';

const defaultProps = {
  type: 'phone',
  tilt: false,
  withShadow: true,
  orientation: 'portrait',
  open: true,
  withStrap: true,
  crown: true,
  controls: 'start',
  ratio: 1.6,
} satisfies Partial<DeviceProps>;

/** A bare name is its shade 6 in light and dark: an object does not change with the scheme. */
function getMaterial(color: MantineColor, theme: MantineTheme) {
  const parsed = parseThemeColor({ color, theme });
  if (parsed.isThemeColor && parsed.shade === undefined) {
    return `var(--mantine-color-${parsed.color}-6)`;
  }
  return getThemeColor(color, theme);
}

const varsResolver = createVarsResolver<DeviceFactory>(
  (theme, { color, strapColor, transitionDuration }) => ({
    // Size and ratio are responsive: DeviceMediaVariables writes them in a style sheet.
    root: {
      '--device-color': color && !isFinish(color) ? getMaterial(color, theme) : undefined,
      '--device-strap-color': strapColor && getMaterial(strapColor, theme),
      '--device-transition-duration':
        transitionDuration === undefined ? undefined : `${transitionDuration}ms`,
    } as Record<string, string | undefined>,
  })
);

interface DeviceFrameProps extends DeviceProps {
  /** Name of the part that draws this frame, for the theme and the static classes */
  part?: string;
  ref?: React.Ref<HTMLDivElement>;
}

/** Every frame, whichever component asks for it. */
export function DeviceFrame({ part, ..._props }: DeviceFrameProps) {
  const props = useProps('Device', defaultProps, _props as DeviceProps);
  const {
    type,
    size,
    color: _color,
    tilt,
    withShadow,
    transitionDuration,
    orientation: _orientation,
    cutout: _cutout,
    open,
    withStrap,
    strapColor: _strapColor,
    crown,
    url,
    title,
    controls,
    ratio,
    children,
    classNames,
    className,
    style,
    styles,
    unstyled,
    vars,
    attributes,
    mod,
    ref,
    ...others
  } = props as typeof props & Pick<DeviceFrameProps, 'ref'>;

  const isPane = type === 'browser' || type === 'window';
  const turns = type === 'phone' || type === 'tablet';
  // An empty color is none, as from a select with an empty option.
  const color = _color || (isPane ? undefined : 'graphite');
  const orientation = turns ? _orientation : undefined;
  const closed = type === 'laptop' && !open;
  const cutout = getCutout(type, _cutout);

  const getStyles = useStyles<DeviceFactory>({
    name: part ? ['Device', part] : 'Device',
    classes,
    props,
    className,
    style,
    classNames,
    styles,
    unstyled,
    attributes,
    vars,
    varsResolver,
  });

  const responsiveClassName = useRandomClassName();
  const isTest = useMantineEnv() === 'test';
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const rig = useRef<HTMLDivElement>(null);
  const screen = useRef<HTMLDivElement>(null);

  const maxTilt = tilt === true ? 10 : clamp(Number(tilt), 0, 20);
  useTilt(root, rig, isTest ? 0 : maxTilt);
  useTurn(root, stage, orientation, isTest ? 0 : (transitionDuration ?? 600));
  useLid(root, screen, closed);

  const glass = (
    <div {...getStyles('glass')}>
      <div ref={screen} {...getStyles('screen')}>
        <DeviceProvider value>{children}</DeviceProvider>
      </div>
      {cutout !== 'none' && <Cutout cutout={cutout} getStyles={getStyles} />}
    </div>
  );

  return (
    <Box
      ref={useMergedRef(root, ref)}
      {...getStyles('root', { focusable: true, className: responsiveClassName })}
      mod={[
        {
          type,
          orientation,
          closed,
          finish: isFinish(color) ? color : undefined,
          tinted: color !== undefined && !isFinish(color),
          cutout: cutout === 'none' ? undefined : cutout,
          'with-shadow': withShadow,
          'without-strap': type === 'watch' && !withStrap,
          static: isTest,
        },
        mod,
      ]}
      // Only a window has a title of its own.
      title={type !== 'window' && typeof title === 'string' ? title : undefined}
      {...others}
    >
      <DeviceMediaVariables
        selector={`.${responsiveClassName}`}
        variables={{
          '--device-size': [size, rem],
          ...(isPane && { '--device-ratio': [ratio, String] }),
        }}
        defaults={{ '--device-size': FRAME_SIZES[type], '--device-ratio': defaultProps.ratio }}
      />
      <div ref={stage} {...getStyles('stage')}>
        <div ref={rig} {...getStyles('rig')}>
          {type === 'laptop' && (
            <Laptop withLens={cutout === 'none'} withShadow={withShadow} getStyles={getStyles}>
              {glass}
            </Laptop>
          )}
          {isPane && (
            <Pane
              controls={controls}
              url={type === 'browser' ? (url ?? '') : undefined}
              title={type === 'window' ? title : undefined}
              getStyles={getStyles}
            >
              {glass}
            </Pane>
          )}
          {type === 'watch' && withStrap && <Strap getStyles={getStyles} />}
          {(turns || type === 'watch') && (
            <Slab type={type} getStyles={getStyles}>
              {glass}
              {type === 'watch' && crown && <Crown crown={crown} getStyles={getStyles} />}
            </Slab>
          )}
        </div>
      </div>
    </Box>
  );
}

function getCutout(type: DeviceProps['type'], cutout: DeviceProps['cutout']) {
  if (type === 'phone') {
    return cutout ?? 'island';
  }
  return type === 'laptop' && cutout === 'notch' ? 'notch' : 'none';
}
