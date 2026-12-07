import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { offeringStatusSchema, type OfferingStatus } from "./offering-status.js";

export type GetOfferingStatusResult = {
  /** When specified, gets the offering status for the current period. */
  current?: Record<string, OfferingStatus>;
  /** When specified, gets the offering status for the next period. */
  nextPeriod?: Record<string, OfferingStatus>;
  /**
   * An identifier that was returned from the previous call to this operation, which can be used to
   * return the next set of items in the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getOfferingStatusResultSchema: Schema<GetOfferingStatusResult> =
  s.object<GetOfferingStatusResult>(
    {
      current: s.optional(
        s.record(
          s.string(),
          s.lazy(() => offeringStatusSchema),
        ),
      ),
      nextPeriod: s.optional(
        s.record(
          s.string(),
          s.lazy(() => offeringStatusSchema),
        ),
      ),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
