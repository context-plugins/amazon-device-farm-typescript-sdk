import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the device instance. Valid values are listed here. */
export const StatusDeviceInstance = {
  InUse: "IN_USE",
  Preparing: "PREPARING",
  Available: "AVAILABLE",
  NotAvailable: "NOT_AVAILABLE",
} as const;
export type StatusDeviceInstance =
  | (typeof StatusDeviceInstance)[keyof typeof StatusDeviceInstance]
  | (string & {});

export const statusDeviceInstanceSchema: EnumSchema<StatusDeviceInstance> =
  s.enumOf<StatusDeviceInstance>(StatusDeviceInstance);
