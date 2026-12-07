import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The run's platform. Allowed values include: ANDROID IOS */
export const PlatformRun = {
  Android: "ANDROID",
  Ios: "IOS",
} as const;
export type PlatformRun = (typeof PlatformRun)[keyof typeof PlatformRun] | (string & {});

export const platformRunSchema: EnumSchema<PlatformRun> = s.enumOf<PlatformRun>(PlatformRun);
