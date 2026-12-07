import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const InsightsType = {
  TestReport: "TEST_REPORT",
  None: "NONE",
} as const;
export type InsightsType = (typeof InsightsType)[keyof typeof InsightsType] | (string & {});

export const insightsTypeSchema: EnumSchema<InsightsType> = s.enumOf<InsightsType>(InsightsType);
