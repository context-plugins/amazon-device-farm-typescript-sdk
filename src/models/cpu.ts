import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Cpu = {
  /** The CPU's frequency. */
  frequency?: string;
  /** The CPU's architecture (for example, x86 or ARM). */
  architecture?: string;
  /**
   * The clock speed of the device's CPU, expressed in hertz (Hz). For example, a 1.2 GHz CPU is
   * expressed as 1200000000.
   */
  clock?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cpuSchema: Schema<Cpu> = s.object<Cpu>(
  {
    frequency: s.optional(s.string()),
    architecture: s.optional(s.string()),
    clock: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
