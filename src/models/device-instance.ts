import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceProfileSchema, type InstanceProfile } from "./instance-profile.js";
import { statusDeviceInstanceSchema, type StatusDeviceInstance } from "./status-device-instance.js";

export type DeviceInstance = {
  /** The Amazon Resource Name (ARN) of the device instance. */
  arn?: string;
  /** The ARN of the device. */
  deviceArn?: string;
  /** An array of strings that describe the device instance. */
  labels?: string[];
  /** The status of the device instance. Valid values are listed here. */
  status?: StatusDeviceInstance;
  /** Unique device identifier for the device instance. */
  udid?: string;
  instanceProfile?: InstanceProfile;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deviceInstanceSchema: Schema<DeviceInstance> = s.object<DeviceInstance>(
  {
    arn: s.optional(s.string()),
    deviceArn: s.optional(s.string()),
    labels: s.optional(s.array(s.string())),
    status: s.optional(s.lazy(() => statusDeviceInstanceSchema)),
    udid: s.optional(s.string()),
    instanceProfile: s.optional(s.lazy(() => instanceProfileSchema)),
  },
  { additionalProperties: s.json() },
);
