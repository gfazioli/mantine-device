import {
  Box,
  factory,
  getThemeColor,
  useMantineTheme,
  useProps,
  useRandomClassName,
  useStyles,
  type BoxProps,
  type ElementProps,
  type Factory,
  type StyleProp,
  type StylesApiProps,
} from '@mantine/core';
import React from 'react';
import { useDeviceContext } from './Device.context';
import { DeviceMediaVariables } from './DeviceMediaVariables';
import classes from './Device.module.css';

export type DeviceScreenStylesNames = 'root' | 'viewport';

export interface DeviceScreenBaseProps {
  /** Width of the layout in px, with the device upright. By default the one of the frame: `390` for a phone, `820` for a tablet, `1280` for a laptop and a browser, `198` for a watch, `800` for a window */
  width?: StyleProp<number>;

  /** Space for what the camera takes from the screen, `true` by default */
  withSafeArea?: boolean;

  /** The screen scrolls when its content is taller, `false` by default */
  scrollable?: boolean;

  /** Props of the element that scrolls, as `onScroll` or `aria-label` */
  viewportProps?: React.ComponentProps<'div'>;

  /** Ref of the element that scrolls */
  viewportRef?: React.Ref<HTMLDivElement>;

  /** What is laid out at that width, then scaled to the glass */
  children?: React.ReactNode;
}

export interface DeviceScreenProps
  extends
    BoxProps,
    DeviceScreenBaseProps,
    StylesApiProps<DeviceScreenFactory>,
    ElementProps<'div'> {}

export type DeviceScreenFactory = Factory<{
  props: DeviceScreenProps;
  ref: HTMLDivElement;
  stylesNames: DeviceScreenStylesNames;
}>;

const partClasses = { root: classes.layout, viewport: classes.viewport };

const defaultProps = {
  withSafeArea: true,
  scrollable: false,
} satisfies Partial<DeviceScreenProps>;

export const DeviceScreen = factory<DeviceScreenFactory>((_props) => {
  const props = useProps('DeviceScreen', defaultProps, _props);
  const {
    width,
    withSafeArea,
    scrollable,
    viewportProps,
    viewportRef,
    bg,
    children,
    classNames,
    className,
    style,
    styles,
    unstyled,
    vars,
    attributes,
    mod,
    ...others
  } = props;

  useDeviceContext();
  const theme = useMantineTheme();
  const responsiveClassName = useRandomClassName();

  const getStyles = useStyles<DeviceScreenFactory>({
    name: 'DeviceScreen',
    classes: partClasses,
    props,
    className,
    style,
    classNames,
    styles,
    unstyled,
    attributes,
    vars,
  });

  // The style sheet paints the background, and a plain color would take its place.
  const background = typeof bg === 'string' ? getThemeColor(bg, theme) : undefined;

  return (
    <Box
      {...getStyles('root', {
        className: responsiveClassName,
        style: { '--device-screen-background': background },
      })}
      bg={background ? undefined : bg}
      mod={mod}
      {...others}
    >
      {width !== undefined && (
        <DeviceMediaVariables
          selector={`.${responsiveClassName}`}
          variables={{ '--device-screen-width': [width, String] }}
        />
      )}
      <Box
        ref={viewportRef}
        tabIndex={scrollable ? 0 : undefined}
        mod={{ 'with-safe-area': withSafeArea, scrollable }}
        {...viewportProps}
        {...getStyles('viewport', {
          focusable: true,
          className: viewportProps?.className,
          style: viewportProps?.style,
        })}
      >
        {children}
      </Box>
    </Box>
  );
});

DeviceScreen.classes = partClasses;
DeviceScreen.displayName = 'DeviceScreen';
