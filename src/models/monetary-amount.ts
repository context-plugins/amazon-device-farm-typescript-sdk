import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { currencyCodeSchema, type CurrencyCode } from "./currency-code.js";

export type MonetaryAmount = {
  /** The numerical amount of an offering or transaction. */
  amount?: number;
  /** The currency code of a monetary amount. For example, USD means U.S. dollars. */
  currencyCode?: CurrencyCode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const monetaryAmountSchema: Schema<MonetaryAmount> = s.object<MonetaryAmount>(
  {
    amount: s.optional(s.float64()),
    currencyCode: s.optional(s.lazy(() => currencyCodeSchema)),
  },
  { additionalProperties: s.json() },
);
