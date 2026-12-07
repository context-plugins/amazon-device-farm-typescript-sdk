import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Counters = {
  /** The total number of entities. */
  total?: number;
  /** The number of passed entities. */
  passed?: number;
  /** The number of failed entities. */
  failed?: number;
  /** The number of warned entities. */
  warned?: number;
  /** The number of errored entities. */
  errored?: number;
  /** The number of stopped entities. */
  stopped?: number;
  /** The number of skipped entities. */
  skipped?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const countersSchema: Schema<Counters> = s.object<Counters>(
  {
    total: s.optional(s.int()),
    passed: s.optional(s.int()),
    failed: s.optional(s.int()),
    warned: s.optional(s.int()),
    errored: s.optional(s.int()),
    stopped: s.optional(s.int()),
    skipped: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
