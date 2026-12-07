import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetDeviceRequest = {
  /** The device type's ARN. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDeviceRequestSchema: Schema<GetDeviceRequest> = s.object<GetDeviceRequest>(
  {
    arn: s.string(),
  },
  { additionalProperties: s.json() },
);
