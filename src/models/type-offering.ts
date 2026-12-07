import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of offering (for example, RECURRING) for a device. */
export const TypeOffering = {
  Recurring: "RECURRING",
} as const;
export type TypeOffering = (typeof TypeOffering)[keyof typeof TypeOffering] | (string & {});

export const typeOfferingSchema: EnumSchema<TypeOffering> = s.enumOf<TypeOffering>(TypeOffering);
