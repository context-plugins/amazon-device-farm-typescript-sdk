import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deviceInstanceSchema, type DeviceInstance } from "./device-instance.js";

export type ListDeviceInstancesResult = {
  /** An object that contains information about your device instances. */
  deviceInstances?: DeviceInstance[];
  /**
   * An identifier that can be used in the next call to this operation to return the next set of
   * items in the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDeviceInstancesResultSchema: Schema<ListDeviceInstancesResult> =
  s.object<ListDeviceInstancesResult>(
    {
      deviceInstances: s.optional(s.array(s.lazy(() => deviceInstanceSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
