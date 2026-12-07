import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deviceFilterSchema, type DeviceFilter } from "./device-filter.js";

export type DeviceSelectionConfiguration = {
  /**
   * Used to dynamically select a set of devices for a test run. A filter is made up of an
   * attribute, an operator, and one or more values. Attribute The aspect of a device such as
   * platform or model used as the selection criteria in a device filter. Allowed values include:
   * ARN: The Amazon Resource Name (ARN) of the device (for example,
   * arn:aws:devicefarm:us-west-2::device:12345Example). PLATFORM: The device platform. Valid values
   * are ANDROID or IOS. OS_VERSION: The operating system version (for example, 10.3.2). MODEL: The
   * device model (for example, iPad 5th Gen). AVAILABILITY: The current availabil
   */
  filters: DeviceFilter[];
  /** The maximum number of devices to be included in a test run. */
  maxDevices: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deviceSelectionConfigurationSchema: Schema<DeviceSelectionConfiguration> =
  s.object<DeviceSelectionConfiguration>(
    {
      filters: s.array(s.lazy(() => deviceFilterSchema)),
      maxDevices: s.int(),
    },
    { additionalProperties: s.json() },
  );
