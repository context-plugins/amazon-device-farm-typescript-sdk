import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteInstanceProfileRequest = {
  /** The Amazon Resource Name (ARN) of the instance profile you are requesting to delete. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteInstanceProfileRequestSchema: Schema<DeleteInstanceProfileRequest> =
  s.object<DeleteInstanceProfileRequest>(
    {
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
