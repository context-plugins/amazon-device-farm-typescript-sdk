import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteDevicePoolRequest = {
  /** Represents the Amazon Resource Name (ARN) of the Device Farm device pool to delete. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDevicePoolRequestSchema: Schema<DeleteDevicePoolRequest> =
  s.object<DeleteDevicePoolRequest>(
    {
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
