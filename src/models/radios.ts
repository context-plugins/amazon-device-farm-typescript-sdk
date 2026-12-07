import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Radios = {
  /** True if Wi-Fi is enabled at the beginning of the test. Otherwise, false. */
  wifi?: boolean;
  /** True if Bluetooth is enabled at the beginning of the test. Otherwise, false. */
  bluetooth?: boolean;
  /** True if NFC is enabled at the beginning of the test. Otherwise, false. */
  nfc?: boolean;
  /** True if GPS is enabled at the beginning of the test. Otherwise, false. */
  gps?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const radiosSchema: Schema<Radios> = s.object<Radios>(
  {
    wifi: s.optional(s.boolean()),
    bluetooth: s.optional(s.boolean()),
    nfc: s.optional(s.boolean()),
    gps: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
