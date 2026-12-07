import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Resolution = {
  /** The screen resolution's width, expressed in pixels. */
  width?: number;
  /** The screen resolution's height, expressed in pixels. */
  height?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resolutionSchema: Schema<Resolution> = s.object<Resolution>(
  {
    width: s.optional(s.int()),
    height: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
