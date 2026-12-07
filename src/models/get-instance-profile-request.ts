import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetInstanceProfileRequest = {
  /** The Amazon Resource Name (ARN) of an instance profile. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInstanceProfileRequestSchema: Schema<GetInstanceProfileRequest> =
  s.object<GetInstanceProfileRequest>(
    {
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
