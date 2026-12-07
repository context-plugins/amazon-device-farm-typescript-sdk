import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StopJobRequest = {
  /** Represents the Amazon Resource Name (ARN) of the Device Farm job to stop. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopJobRequestSchema: Schema<StopJobRequest> = s.object<StopJobRequest>(
  {
    arn: s.string(),
  },
  { additionalProperties: s.json() },
);
