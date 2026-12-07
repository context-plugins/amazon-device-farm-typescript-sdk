import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The device's form factor. Allowed values include: PHONE TABLET */
export const FormFactor = {
  Phone: "PHONE",
  Tablet: "TABLET",
} as const;
export type FormFactor = (typeof FormFactor)[keyof typeof FormFactor] | (string & {});

export const formFactorSchema: EnumSchema<FormFactor> = s.enumOf<FormFactor>(FormFactor);
