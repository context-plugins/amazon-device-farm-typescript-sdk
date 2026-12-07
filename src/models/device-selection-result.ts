import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deviceFilterSchema, type DeviceFilter } from "./device-filter.js";

export type DeviceSelectionResult = {
  /** The filters in a device selection result. */
  filters?: DeviceFilter[];
  /** The number of devices that matched the device filter selection criteria. */
  matchedDevicesCount?: number;
  /** The maximum number of devices to be selected by a device filter and included in a test run. */
  maxDevices?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deviceSelectionResultSchema: Schema<DeviceSelectionResult> = s.object<DeviceSelectionResult>(
  {
    filters: s.optional(s.array(s.lazy(() => deviceFilterSchema))),
    matchedDevicesCount: s.optional(s.int()),
    maxDevices: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
