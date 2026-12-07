import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeSchema, type Attribute } from "./attribute.js";
import { operatorSchema, type Operator } from "./operator.js";

export type Rule = {
  /**
   * The rule's stringified attribute. For example, specify the value as "\"abc\"". The supported
   * operators for each attribute are provided in the following list. APPIUM_VERSION The Appium
   * version for the test. Supported operators: CONTAINS ARN The Amazon Resource Name (ARN) of the
   * device (for example, arn:aws:devicefarm:us-west-2::device:12345Example. Supported operators:
   * EQUALS, IN, NOT_IN AVAILABILITY The current availability of the device. Valid values are
   * AVAILABLE, HIGHLY_AVAILABLE, BUSY, or TEMPORARY_NOT_AVAILABLE. Supported operators: EQUALS
   * FLEET_TYPE The fleet type. Valid values are PUBLI
   */
  attribute?: Attribute;
  /**
   * Specifies how Device Farm compares the rule's attribute to the value. For the operators that
   * are supported by each attribute, see the attribute descriptions.
   */
  operator?: Operator;
  /** The rule's value. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleSchema: Schema<Rule> = s.object<Rule>(
  {
    attribute: s.optional(s.lazy(() => attributeSchema)),
    operator: s.optional(s.lazy(() => operatorSchema)),
    value: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
