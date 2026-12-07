import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetDevicePoolRequest = {
  /** The device pool's ARN. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDevicePoolRequestSchema: Schema<GetDevicePoolRequest> = s.object<GetDevicePoolRequest>(
  {
    arn: s.string(),
  },
  { additionalProperties: s.json() },
);
