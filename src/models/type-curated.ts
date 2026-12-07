import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of network profile to return information about. Valid values are listed here. */
export const TypeCurated = {
  Curated: "CURATED",
  Private: "PRIVATE",
} as const;
export type TypeCurated = (typeof TypeCurated)[keyof typeof TypeCurated] | (string & {});

export const typeCuratedSchema: EnumSchema<TypeCurated> = s.enumOf<TypeCurated>(TypeCurated);
