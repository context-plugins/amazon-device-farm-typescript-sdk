import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { devicePoolSchema, type DevicePool } from "./device-pool.js";

export type UpdateDevicePoolResult = {
  devicePool?: DevicePool;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateDevicePoolResultSchema: Schema<UpdateDevicePoolResult> = s.object<UpdateDevicePoolResult>(
  {
    devicePool: s.optional(s.lazy(() => devicePoolSchema)),
  },
  { additionalProperties: s.json() },
);
