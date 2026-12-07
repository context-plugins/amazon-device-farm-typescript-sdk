import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  devicePoolCompatibilityResultSchema,
  type DevicePoolCompatibilityResult,
} from "./device-pool-compatibility-result.js";

export type GetDevicePoolCompatibilityResult = {
  /** Information about compatible devices. */
  compatibleDevices?: DevicePoolCompatibilityResult[];
  /** Information about incompatible devices. */
  incompatibleDevices?: DevicePoolCompatibilityResult[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDevicePoolCompatibilityResultSchema: Schema<GetDevicePoolCompatibilityResult> =
  s.object<GetDevicePoolCompatibilityResult>(
    {
      compatibleDevices: s.optional(s.array(s.lazy(() => devicePoolCompatibilityResultSchema))),
      incompatibleDevices: s.optional(s.array(s.lazy(() => devicePoolCompatibilityResultSchema))),
    },
    { additionalProperties: s.json() },
  );
