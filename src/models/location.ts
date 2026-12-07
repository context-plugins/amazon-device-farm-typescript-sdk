import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Location = {
  /** The latitude. */
  latitude: number;
  /** The longitude. */
  longitude: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const locationSchema: Schema<Location> = s.object<Location>(
  {
    latitude: s.float64(),
    longitude: s.float64(),
  },
  { additionalProperties: s.json() },
);
