import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProblemDetail = {
  /** The problem detail's ARN. */
  arn?: string;
  /** The problem detail's name. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const problemDetailSchema: Schema<ProblemDetail> = s.object<ProblemDetail>(
  {
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
