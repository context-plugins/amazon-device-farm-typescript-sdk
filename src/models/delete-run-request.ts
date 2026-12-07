import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteRunRequest = {
  /** The Amazon Resource Name (ARN) for the run to delete. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteRunRequestSchema: Schema<DeleteRunRequest> = s.object<DeleteRunRequest>(
  {
    arn: s.string(),
  },
  { additionalProperties: s.json() },
);
