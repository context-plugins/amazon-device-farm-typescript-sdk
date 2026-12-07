import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates how likely a device is available for a test run. Currently available in the ListDevices
 * and GetDevice API methods.
 */
export const Availability = {
  TemporaryNotAvailable: "TEMPORARY_NOT_AVAILABLE",
  Busy: "BUSY",
  Available: "AVAILABLE",
  HighlyAvailable: "HIGHLY_AVAILABLE",
} as const;
export type Availability = (typeof Availability)[keyof typeof Availability] | (string & {});

export const availabilitySchema: EnumSchema<Availability> = s.enumOf<Availability>(Availability);
