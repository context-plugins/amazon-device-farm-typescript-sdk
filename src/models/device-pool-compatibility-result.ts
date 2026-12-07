import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deviceSchema, type Device } from "./device.js";
import { incompatibilityMessageSchema, type IncompatibilityMessage } from "./incompatibility-message.js";

export type DevicePoolCompatibilityResult = {
  device?: Device;
  /** Whether the result was compatible with the device pool. */
  compatible?: boolean;
  /** Information about the compatibility. */
  incompatibilityMessages?: IncompatibilityMessage[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const devicePoolCompatibilityResultSchema: Schema<DevicePoolCompatibilityResult> =
  s.object<DevicePoolCompatibilityResult>(
    {
      device: s.optional(s.lazy(() => deviceSchema)),
      compatible: s.optional(s.boolean()),
      incompatibilityMessages: s.optional(s.array(s.lazy(() => incompatibilityMessageSchema))),
    },
    { additionalProperties: s.json() },
  );
