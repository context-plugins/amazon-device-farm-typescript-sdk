import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies how Device Farm compares the filter's attribute to the value. See the attribute
 * descriptions.
 */
export const OperatorDeviceFilter = {
  Equals: "EQUALS",
  LessThan: "LESS_THAN",
  LessThanOrEquals: "LESS_THAN_OR_EQUALS",
  GreaterThan: "GREATER_THAN",
  GreaterThanOrEquals: "GREATER_THAN_OR_EQUALS",
  In: "IN",
  NotIn: "NOT_IN",
  Contains: "CONTAINS",
} as const;
export type OperatorDeviceFilter =
  | (typeof OperatorDeviceFilter)[keyof typeof OperatorDeviceFilter]
  | (string & {});

export const operatorDeviceFilterSchema: EnumSchema<OperatorDeviceFilter> =
  s.enumOf<OperatorDeviceFilter>(OperatorDeviceFilter);
