import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { devicePoolSchema, type DevicePool } from "./device-pool.js";

export type ListDevicePoolsResult = {
  /** Information about the device pools. */
  devicePools?: DevicePool[];
  /**
   * If the number of items that are returned is significantly large, this is an identifier that is
   * also returned. It can be used in a subsequent call to this operation to return the next set of
   * items in the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDevicePoolsResultSchema: Schema<ListDevicePoolsResult> = s.object<ListDevicePoolsResult>(
  {
    devicePools: s.optional(s.array(s.lazy(() => devicePoolSchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
