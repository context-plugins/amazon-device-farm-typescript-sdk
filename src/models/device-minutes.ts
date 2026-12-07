import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeviceMinutes = {
  /** When specified, represents the total minutes used by the resource to run tests. */
  total?: number;
  /**
   * When specified, represents only the sum of metered minutes used by the resource to run tests.
   */
  metered?: number;
  /**
   * When specified, represents only the sum of unmetered minutes used by the resource to run tests.
   */
  unmetered?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deviceMinutesSchema: Schema<DeviceMinutes> = s.object<DeviceMinutes>(
  {
    total: s.optional(s.float64()),
    metered: s.optional(s.float64()),
    unmetered: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
