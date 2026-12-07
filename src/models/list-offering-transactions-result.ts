import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { offeringTransactionSchema, type OfferingTransaction } from "./offering-transaction.js";

export type ListOfferingTransactionsResult = {
  /** The audit log of subscriptions you have purchased and modified through AWS Device Farm. */
  offeringTransactions?: OfferingTransaction[];
  /**
   * An identifier that was returned from the previous call to this operation, which can be used to
   * return the next set of items in the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listOfferingTransactionsResultSchema: Schema<ListOfferingTransactionsResult> =
  s.object<ListOfferingTransactionsResult>(
    {
      offeringTransactions: s.optional(s.array(s.lazy(() => offeringTransactionSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
