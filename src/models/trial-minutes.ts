import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TrialMinutes = {
  /** The total number of free trial minutes that the account started with. */
  total?: number;
  /** The number of free trial minutes remaining in the account. */
  remaining?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trialMinutesSchema: Schema<TrialMinutes> = s.object<TrialMinutes>(
  {
    total: s.optional(s.float64()),
    remaining: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
