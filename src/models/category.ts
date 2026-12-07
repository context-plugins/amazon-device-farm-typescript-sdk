import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The upload's category. Allowed values include: CURATED: An upload managed by AWS Device Farm.
 * PRIVATE: An upload managed by the AWS Device Farm customer.
 */
export const Category = {
  Curated: "CURATED",
  Private: "PRIVATE",
} as const;
export type Category = (typeof Category)[keyof typeof Category] | (string & {});

export const categorySchema: EnumSchema<Category> = s.enumOf<Category>(Category);
