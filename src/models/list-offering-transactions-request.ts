import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListOfferingTransactionsRequest = {
  /**
   * An identifier that was returned from the previous call to this operation, which can be used to
   * return the next set of items in the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listOfferingTransactionsRequestSchema: Schema<ListOfferingTransactionsRequest> =
  s.object<ListOfferingTransactionsRequest>(
    {
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
