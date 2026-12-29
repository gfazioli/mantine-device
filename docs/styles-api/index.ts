import type { StylesApiData } from '../components/styles-api.types';
import { DeviceScreenStylesApi, DeviceStylesApi } from './Device.styles-api';

export const STYLES_API_DATA: Record<string, StylesApiData<any>> = {
  Device: DeviceStylesApi,
  DeviceScreen: DeviceScreenStylesApi,
};
