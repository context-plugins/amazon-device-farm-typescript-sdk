import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies how Device Farm compares the rule's attribute to the value. For the operators that are
 * supported by each attribute, see the attribute descriptions.
 */
export const Operator = {
  Equals: "EQUALS",
  LessThan: "LESS_THAN",
  LessThanOrEquals: "LESS_THAN_OR_EQUALS",
  GreaterThan: "GREATER_THAN",
  GreaterThanOrEquals: "GREATER_THAN_OR_EQUALS",
  In: "IN",
  NotIn: "NOT_IN",
  Contains: "CONTAINS",
} as const;
export type Operator = (typeof Operator)[keyof typeof Operator] | (string & {});

export const operatorSchema: EnumSchema<Operator> = s.enumOf<Operator>(Operator);
