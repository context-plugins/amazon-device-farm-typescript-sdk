import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ArgumentException = {
  /** Any additional information about the exception. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const argumentExceptionSchema: Schema<ArgumentException> = s.object<ArgumentException>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
