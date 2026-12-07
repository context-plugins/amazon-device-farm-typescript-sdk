import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateDeviceInstanceRequest = {
  /** The Amazon Resource Name (ARN) of the device instance. */
  arn: string;
  /** The ARN of the profile that you want to associate with the device instance. */
  profileArn?: string;
  /** An array of strings that you want to associate with the device instance. */
  labels?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateDeviceInstanceRequestSchema: Schema<UpdateDeviceInstanceRequest> =
  s.object<UpdateDeviceInstanceRequest>(
    {
      arn: s.string(),
      profileArn: s.optional(s.string()),
      labels: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
