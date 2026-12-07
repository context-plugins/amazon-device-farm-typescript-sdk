import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetDeviceInstanceRequest = {
  /** The Amazon Resource Name (ARN) of the instance you're requesting information about. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDeviceInstanceRequestSchema: Schema<GetDeviceInstanceRequest> =
  s.object<GetDeviceInstanceRequest>(
    {
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
