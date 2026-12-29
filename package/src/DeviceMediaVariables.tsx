import {
  getBaseValue,
  getSortedBreakpoints,
  InlineStyles,
  keys,
  useMantineTheme,
  type StyleProp,
} from '@mantine/core';
import React from 'react';

type Value = string | number;

interface DeviceMediaVariablesProps {
  selector: string;

  /** The variables, each with its responsive value and how a value is written in CSS */
  variables: Record<string, [value: StyleProp<Value> | undefined, toCss: (value: Value) => string]>;

  /** Where an object with no `base` starts from */
  defaults?: Record<string, Value>;
}

/** The responsive props in a style sheet: an inline value would win over its media queries. */
export function DeviceMediaVariables({ selector, variables, defaults }: DeviceMediaVariablesProps) {
  const theme = useMantineTheme();

  const styles: Record<string, string> = {};
  const queries: Record<string, Record<string, string>> = {};

  keys(variables).forEach((variable) => {
    const [value, toCss] = variables[variable];
    const base = getBaseValue(value) ?? defaults?.[variable];
    if (base !== undefined) {
      styles[variable] = toCss(base);
    }

    if (typeof value === 'object' && value !== null) {
      keys(theme.breakpoints).forEach((breakpoint) => {
        const at = (value as Record<string, Value | undefined>)[breakpoint];
        if (at !== undefined) {
          queries[breakpoint] = { ...queries[breakpoint], [variable]: toCss(at) };
        }
      });
    }
  });

  const media = getSortedBreakpoints(keys(queries), theme.breakpoints).map((breakpoint) => ({
    query: `(min-width: ${theme.breakpoints[breakpoint.value]})`,
    styles: queries[breakpoint.value],
  }));

  return <InlineStyles styles={styles} media={media} selector={selector} />;
}
