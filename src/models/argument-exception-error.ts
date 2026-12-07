import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ArgumentExceptionError = {
  /** Any additional information about the exception. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const argumentExceptionErrorSchema: Schema<ArgumentExceptionError> = s.object<ArgumentExceptionError>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
